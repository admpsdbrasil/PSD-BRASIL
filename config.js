// PSD Brasil — configuração pública do site.
// A chave "anon" do Supabase é pública por natureza: a segurança fica nas regras (RLS) do banco.
window.PSDB_CONFIG = {
  supabaseUrl: "https://wrknfqalbnssyhwjqwem.supabase.co",
  supabaseAnonKey: "sb_publishable_SeQXNhK0AW9RSz9Yx4KZ8g_skUVGOXO", // chave pública (publishable)
  siteUrl: "https://admpsdbrasil.github.io/PSD-BRASIL/",
  maxUploadBytes: 157286400, // 150 MB por arquivo (exige o plano Pro do Supabase com o limite global em 150 MB)
  google: false,         // true depois de ativar o login com Google no Supabase
  contato: ""            // WhatsApp ou e-mail para assinaturas enquanto o pagamento não é integrado
};
