// PSD Brasil — configuração pública do site.
// A chave "anon" do Supabase é pública por natureza: a segurança fica nas regras (RLS) do banco.
window.PSDB_CONFIG = {
  supabaseUrl: "https://wrknfqalbnssyhwjqwem.supabase.co",
  supabaseAnonKey: "sb_publishable_SeQXNhK0AW9RSz9Yx4KZ8g_skUVGOXO", // chave pública (publishable)
  siteUrl: "https://admpsdbrasil.github.io/PSD-BRASIL/",
  maxUploadBytes: 262144000, // 250 MB por arquivo (contas comuns; o admin não tem limite)
  filesApi: "https://psdb-arquivos.admpsdbrasil.workers.dev", // endereço do Worker de arquivos (Backblaze B2); vazio = usa o Supabase Storage (máx. 50 MB)
  google: false,         // true depois de ativar o login com Google no Supabase
  contato: "admpsdbrasil@gmail.com", // aparece no rodapé, nas páginas legais e ao assinar um plano
  instagram: ""          // ex.: "psdbrasil" — quando preencher, o link aparece no rodapé
};
