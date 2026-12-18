// PSD Brasil — Agentes de IA (Supabase Edge Function)
// Precisa do segredo ANTHROPIC_API_KEY no projeto. Opcional: AGENT_MODEL.
import { createClient } from "npm:@supabase/supabase-js@2.120.0";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const AGENTS: Record<string, { cost: number; prompt: (input: string) => string; json?: boolean }> = {
  legenda: {
    cost: 2,
    prompt: (i) => `Você é redator de social media no Brasil. Escreva 3 opções de legenda para Instagram sobre o pedido abaixo. Cada uma com um gancho forte na primeira linha, até 450 caracteres, e 3 a 5 hashtags no fim. Português do Brasil. Formato: "Opção 1", "Opção 2", "Opção 3".\n\nPedido: ${i}`,
  },
  briefing: {
    cost: 3,
    prompt: (i) => `Você é diretor de arte de um estúdio brasileiro. Transforme o pedido do cliente abaixo em um briefing de design organizado com estes títulos: Objetivo; Público; Mensagem principal; Peças e formatos (com medidas em px); Textos obrigatórios; Tom visual; Referências sugeridas (descreva, sem links); Dúvidas para o cliente. Seja direto. Português do Brasil.\n\nPedido: ${i}`,
  },
  prompt: {
    cost: 1,
    prompt: (i) => `Crie 3 prompts em inglês, detalhados, para gerar imagens com IA para o pedido abaixo. Cada prompt descreve assunto, composição, luz, lente, paleta e estilo, e termina com a proporção sugerida. Depois de cada um, uma linha "Em português:" com um resumo.\n\nPedido: ${i}`,
  },
  paleta: {
    cost: 1,
    json: true,
    prompt: (i) => `Crie uma paleta de 5 cores para este tema de design: "${i}". Responda SOMENTE com JSON, sem texto fora dele: {"nome":"nome da paleta","cores":[{"hex":"#RRGGBB","nome":"nome curto em português","uso":"onde usar, até 8 palavras"}]}`,
  },
};

const reply = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return reply({ error: "method" }, 405);

  const auth = req.headers.get("Authorization") ?? "";
  const url = Deno.env.get("SUPABASE_URL")!;
  const userClient = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: auth } } });
  const { data: { user } } = await userClient.auth.getUser();
  if (!user) return reply({ error: "login_required" }, 401);

  let body: { agent?: string; input?: string };
  try { body = await req.json(); } catch { return reply({ error: "bad_request" }, 400); }
  const agent = AGENTS[body.agent ?? ""];
  const input = String(body.input ?? "").trim().slice(0, 4000);
  if (!agent || !input) return reply({ error: "bad_request" }, 400);

  const key = Deno.env.get("ANTHROPIC_API_KEY");
  if (!key) return reply({ error: "ia_off" }, 503);

  const { data: left, error: spendErr } = await userClient.rpc("spend_credits", { n: agent.cost });
  if (spendErr) return reply({ error: spendErr.message.includes("no_credits") ? "no_credits" : "credits_error" }, 402);

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({
        model: Deno.env.get("AGENT_MODEL") ?? "claude-haiku-5-5",
        max_tokens: 1500,
        messages: [{ role: "user", content: agent.prompt(input) }],
      }),
    });
    if (!r.ok) throw new Error("ai_" + r.status);
    const data = await r.json();
    const text: string = (data.content ?? []).filter((c: { type: string }) => c.type === "text").map((c: { text: string }) => c.text).join("\n").trim();
    let result: unknown = text;
    if (agent.json) {
      const m = text.match(/\{[\s\S]*\}/);
      result = m ? JSON.parse(m[0]) : null;
      if (!result) throw new Error("ai_json");
    }
    return reply({ result, credits: left });
  } catch (e) {
    // devolve os créditos se a IA falhar
    const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    await admin.rpc("refund_credits", { uid: user.id, n: agent.cost });
    return reply({ error: "ai_failed", detail: String(e) }, 502);
  }
});
