/* PSD Brasil — app.js (site ligado ao Supabase) */
(() => {
const PAL=[['#0b3d2e','#0fbf5c','#fff','#ffd21f'],['#0d1b4c','#2f6bff','#fff','#ffd21f'],['#2a0808','#e8251a','#fff','#ffd9a8'],['#111','#3a3a3a','#fff','#ffd21f'],['#efe7d8','#e2cfae','#1a1a1a','#c2410c'],['#1d0f3a','#ff3d81','#fff','#38e1ff'],['#062a3a','#00b3c7','#fff','#ffe066'],['#3a1600','#ff7a1a','#fff','#fff1c2'],['#05070f','#1e3a8a','#fff','#7dd3fc'],['#f4f6f9','#d6e0ec','#0b1220','#2f6bff'],['#14321f','#c9a227','#fff','#ffe08a']];
const AUT=['@ana.criativa','@leo.designs','@studiovitoria','@marcos.art','@ju.graphics','@pedrohdesign','@lari.mkt','@igorlayouts'];
// [título, categoria, formato, premium(1)/grátis(0), comunidade(1)/equipe(0), palavra grande, apoio, layout, paleta, proporção, downloads]
const RAW=[
['Flyer culto de jovens PSD editável','Igreja & Gospel','PSD',1,0,'Jovens','Sábado 19h30',0,8,'4/5',18420],
['Flyer Natal em família — post e story','Natal','PSD',0,0,'Natal','Cantata 24/12',1,2,'4/5',22311],
['Arte Ano Novo festa da virada','Ano Novo','PSD',1,1,'2027','Réveillon',0,3,'9/16',9840],
['Flyer agenda de shows do artista','Flyers de Evento','PSD',1,0,'Agenda','Turnê de verão',3,5,'4/5',15702],
['Mockup camiseta frente e costas','Mockups','Mockup',1,0,'Tee','Mockup realista',4,6,'1/1',30155],
['Post delivery hambúrguer artesanal','Delivery & Food','PSD',0,1,'Burger','Peça agora',2,7,'4/5',12034],
['Flyer jogo de futebol — transmissão','Futebol','PSD',1,0,'Hoje','Final do estadual',1,0,'4/5',8733],
['Fonte display Brasa Black','Fontes','Fonte',1,0,'Brasa Black','',5,3,'4/3',4410],
['Kit social media imobiliária','Social Media','PSD',1,1,'Venda','Apto 3 quartos',3,9,'1/1',6120],
['Mockup celular na mão — tela de app','Mockups','Mockup',0,0,'App','Mockup de tela',4,1,'4/5',27840],
['PNG recorte folhas tropicais','PNG & Recortes','PNG',0,1,'Tropical','PNG sem fundo',0,10,'1/1',41208],
['Banner YouTube canal de pregação','Igreja & Gospel','PSD',0,1,'Palavra','Ao vivo domingo',3,8,'16/9',5320],
['Flyer conferência de mulheres','Igreja & Gospel','PSD',1,0,'Elas','Conferência 2027',2,5,'4/5',11902],
['Story promoção Black Friday','Social Media','PSD',1,0,'Off','Até 70% off',1,3,'9/16',19045],
['Vetor ícones linha — 120 ícones','Vetores & Ícones','Vetor',0,0,'Ícones','120 em linha',5,9,'4/3',16480],
['Flyer aniversário 15 anos','Flyers de Evento','PSD',0,1,'15 anos','Festa da Bia',0,5,'4/5',7210],
['Template Reels abertura de culto','Templates de Vídeo','Vídeo',1,0,'Culto','After Effects',2,8,'9/16',3870],
['Mockup caneca cerâmica','Mockups','Mockup',0,1,'Caneca','Mockup 3D',4,4,'1/1',9214],
['Post pizza fim de semana','Delivery & Food','PSD',1,1,'Pizza','2 por 1 sexta',0,7,'1/1',8110],
['Fonte script Saudade','Fontes','Fonte',0,1,'Saudade','',5,4,'4/3',6902],
['Flyer batismo nas águas','Igreja & Gospel','PSD',0,0,'Batismo','Domingo 9h',3,6,'4/5',10388],
['Escalação time — post','Futebol','PSD',0,1,'Escalação','Rodada 12',2,0,'4/5',5104],
['PNG fumaça e luz para composição','PNG & Recortes','PNG',1,0,'Luz','Overlay PNG',0,8,'16/9',13990],
['Carrossel educativo Instagram','Social Media','PSD',0,0,'Dicas','Carrossel 10 telas',3,1,'1/1',14772],
['Flyer Natal solidário','Natal','PSD',1,1,'Doe','Campanha 2026',2,10,'4/5',4366],
['Mockup sacola kraft','Mockups','Mockup',1,0,'Sacola','Mockup branding',4,10,'4/5',7720],
['Convite casamento minimalista','Flyers de Evento','PSD',0,0,'Sim','Convite digital',3,4,'4/5',9902],
['Flyer culto de Ano Novo','Ano Novo','PSD',0,1,'Vigília','31/12 às 22h',1,1,'4/5',6830],
['Vetor padrões geométricos','Vetores & Ícones','Vetor',1,1,'Pattern','Seamless',2,6,'1/1',3402],
['Thumb para YouTube estilo reação','Social Media','PSD',0,1,'Reagi','Thumbnail',1,5,'16/9',11250],
['Flyer conferência de louvor','Igreja & Gospel','PSD',1,0,'Louvor','Noite de adoração',0,1,'4/5',20107],
['Post açaí na tigela','Delivery & Food','PSD',0,0,'Açaí','Monte o seu',3,5,'4/5',7345],
['Template lower third pregação','Templates de Vídeo','Vídeo',0,0,'Pr. Lucas','Lower third',3,8,'16/9',2950],
['Mockup outdoor rodovia','Mockups','Mockup',1,1,'Outdoor','Mockup urbano',4,3,'16/9',5003],
['Flyer festival de verão','Flyers de Evento','PSD',1,0,'Verão','Praia 10/01',2,6,'4/5',12644],
['Fonte grotesca Ordem','Fontes','Fonte',1,0,'Ordem','',5,0,'4/3',3118]];
const DEMO=RAW.map((r,i)=>({id:'a'+(i+1),t:r[0],cat:r[1],fmt:r[2],pro:!!r[3],com:!!r[4],big:r[5],sub:r[6],lay:r[7],pal:r[8],ra:r[9],dl:r[10],aut:r[4]?AUT[i%AUT.length]:'Equipe PSD Brasil',size:[48,126,212,84,310,64][i%6],date:i,demo:true}));
const CATS=[['Igreja & Gospel',3912,8,0],['Flyers de Evento',8120,5,3],['Shows & Artistas',0,1,3],['Social Media',12306,1,1],['Mockups',2145,6,4],['Natal',4980,2,1],['Ano Novo',1730,3,0],['Futebol',2870,0,2],['Delivery & Food',4118,7,0],['Fontes',860,4,5],['PNG & Recortes',18240,10,0],['Vetores & Ícones',9731,9,2],['Templates de Vídeo',1204,8,3]];
const CATW={'Igreja & Gospel':'Igreja','Flyers de Evento':'Flyers','Shows & Artistas':'Shows','Social Media':'Social','Mockups':'Mockups','Natal':'Natal','Ano Novo':'2027','Futebol':'Futebol','Delivery & Food':'Delivery','Fontes':'Fontes','PNG & Recortes':'PNG','Vetores & Ícones':'Vetores','Templates de Vídeo':'Vídeo'};
const TREND=['Natal','Ano Novo','Culto','Mockup','Futebol','Delivery','Conferência','Fontes'];
const PLANS=[
{id:'lite',n:'Premium Lite',d:'Para começar a criar',p:'34,90',dia:'1,16',dl:10,ia:200,gb:5,mx:'250 MB',mxb:250,f:['10 downloads por dia','200 créditos de IA por mês','Acesso a todos os arquivos Premium','Drive com 5 GB, arquivos de até 250 MB','Gestão com até 60 clientes','40 projetos por mês','120 orçamentos por mês','30 marcas e 40 personagens','Site sem anúncios','Acesso ao Academy']},
{id:'pro',n:'Premium Pro',d:'Para freelancers e criadores',p:'49,90',dia:'1,66',dl:20,ia:400,gb:10,mx:'250 MB',mxb:250,f:['20 downloads por dia','400 créditos de IA por mês','Acesso a todos os arquivos Premium','Drive com 10 GB, arquivos de até 250 MB','Gestão com até 250 clientes','150 projetos por mês','350 orçamentos por mês','100 marcas e 150 personagens','Site sem anúncios','Acesso ao Academy']},
{id:'plus',n:'Premium Plus',d:'Para quem baixa muito',p:'89,90',dia:'3,00',dl:40,ia:600,gb:20,mx:'250 MB',mxb:250,pop:1,f:['40 downloads por dia','600 créditos de IA por mês','Acesso a todos os arquivos Premium','Drive com 20 GB, arquivos de até 250 MB','Gestão com até 2.000 clientes','1.500 projetos por mês','2.000 orçamentos por mês','300 marcas e 500 personagens','Site sem anúncios','Acesso ao Academy']},
{id:'business',n:'Premium Business',d:'Para agências e equipes',or:1,p:'299,90',dia:'10,00',dl:100,ia:3000,gb:100,mx:'250 MB',mxb:250,f:['100 downloads por dia para toda a equipe','3.000 créditos de IA por mês compartilhados','Acesso a todos os arquivos Premium','Drive com 100 GB, arquivos de até 250 MB','Gestão com clientes sem limite','Projetos sem limite','5.000 orçamentos por mês','1.000 marcas e 1.000 personagens','Site sem anúncios','Acesso ao Academy','Equipe com até 10 pessoas','Downloads, créditos e Drive compartilhados','Histórico de quem baixou e gastou créditos']}];
const FREE={id:'gratis',n:'Grátis',d:'Para conhecer o PSD Brasil',p:'0,00',dl:1,ia:20,gb:1,mx:'250 MB',mxb:250,seats:1,f:['1 download por dia (arquivos grátis)','20 créditos de IA por mês','Drive com 1 GB, arquivos de até 250 MB','Enviar arquivos para a comunidade']};
/* recursos ainda em construção aparecem com o selo "em breve" */
const SOONRX=/créditos de IA|Gestão|projetos|orçamentos|marcas|Academy/i;
const feat=x=>typeof x==='string'?{t:x,soon:SOONRX.test(x)}:x;
const LIMDEF={gratis:{clients:0,projects:0,budgets:0,brands:0,characters:0,academy:false,no_ads:false,team_history:false},lite:{clients:60,projects:40,budgets:120,brands:30,characters:40,academy:true,no_ads:true,team_history:false},pro:{clients:250,projects:150,budgets:350,brands:100,characters:150,academy:true,no_ads:true,team_history:false},plus:{clients:2000,projects:1500,budgets:2000,brands:300,characters:500,academy:true,no_ads:true,team_history:false},business:{clients:-1,projects:-1,budgets:5000,brands:1000,characters:1000,academy:true,no_ads:true,team_history:true}};
[FREE,...PLANS].forEach(p=>{p.lim=p.lim||LIMDEF[p.id]||{};p.seats=p.seats||(p.id==='business'?10:1)});
const AGENTS=[
{id:'legenda',n:'Agente de Legendas',d:'Escreve 3 legendas com gancho e hashtags para o seu post.',c:2,col:'#14c164',ph:'Ex.: post do culto de jovens deste sábado, tema "Raízes", 19h30',live:1},
{id:'briefing',n:'Agente de Briefing',d:'Transforma o pedido bagunçado do cliente em um briefing de design organizado.',c:3,col:'#31a8ff',ph:'Cole aqui a mensagem do cliente pedindo a arte…',live:1},
{id:'prompt',n:'Agente de Prompts',d:'Cria prompts detalhados para gerar imagens com IA (luz, lente, composição).',c:1,col:'#ffd21f',ph:'Ex.: fundo para flyer de Natal, cidade à noite, luzes quentes',live:1},
{id:'paleta',n:'Agente de Paleta',d:'Monta uma paleta de 5 cores com nome e uso de cada cor para o seu tema.',c:1,col:'#ff7a1a',ph:'Ex.: série de mensagens "Deserto", clima de esperança',live:1},
{id:'flyer',n:'Agente Flyer',d:'Gera um flyer em PSD com camadas a partir do seu briefing.',c:10,col:'#ff3d81'},
{id:'fundo',n:'Remover fundo',d:'Recorta pessoas e produtos em PNG com bordas limpas.',c:1,col:'#7dd3fc'},
{id:'upscale',n:'Ampliar 4x',d:'Aumenta a resolução de fotos para impressão e telão.',c:2,col:'#c9a227'},
{id:'mockup',n:'Mockup instantâneo',d:'Aplica sua arte em camisetas, telas e embalagens.',c:3,col:'#00b3c7'}];
const SITES=[
{n:'Portfólio de designer',d:'Uma página com seus trabalhos, serviços e contato.',pal:1,pro:0,b:'Seu trabalho',nv:'portfólio'},
{n:'Landing page de evento',d:'Inscrições, programação e contagem para o evento.',pal:5,pro:1,b:'Conferência 2027',nv:'evento'},
{n:'Site de igreja',d:'Horários de culto, ministérios, ao vivo e localização.',pal:8,pro:1,b:'Bem-vindo à casa',nv:'igreja'},
{n:'Link na bio',d:'Todos os seus links em uma página leve para o Instagram.',pal:0,pro:0,b:'@seuperfil',nv:'links'},
{n:'Cardápio digital',d:'Cardápio com fotos, preços e botão de pedido.',pal:7,pro:1,b:'Peça agora',nv:'cardápio'},
{n:'Página de vendas',d:'Página longa para infoproduto com prova e oferta.',pal:3,pro:1,b:'Oferta especial',nv:'curso'}];


const FAQ=[['O PSD Brasil é grátis?','Sim. Com a conta grátis você baixa arquivos marcados como Grátis, guarda arquivos no Drive e publica seus PSDs na comunidade. Os planos Premium liberam todos os arquivos, mais downloads por dia e mais espaço.'],['Posso usar os arquivos em trabalhos para clientes?','Sim. Arquivos baixados podem ser usados em projetos pessoais e comerciais, inclusive para clientes. Só não é permitido revender ou redistribuir o arquivo original como está.'],['Como funcionam os créditos de IA?','Os créditos de IA serão usados nos agentes, que estão chegando. Cada plano recebe créditos todo mês, e cada agente vai mostrar quanto usa por geração. No Business, os créditos são compartilhados pela equipe.'],['Posso enviar meus próprios PSDs?','Sim. Envie para o Meu Drive e, se quiser, publique na comunidade. Cada arquivo passa por revisão da equipe antes de aparecer para todos.'],['Posso cancelar quando quiser?','Sim. O plano continua ativo até o fim do período já pago e não renova depois do cancelamento.'],['O que muda no Premium Business?','Equipe com até 10 pessoas, downloads, créditos e Drive compartilhados, e histórico de quem baixou e gastou créditos.']];


/* ===== CONFIG E SUPABASE ===== */
const CFG = window.PSDB_CONFIG || {};
const sb = (CFG.supabaseUrl && CFG.supabaseAnonKey && window.supabase) ? window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey) : null;
const SITE = CFG.siteUrl || (location.origin + location.pathname);
const MAXUP = CFG.maxUploadBytes || 52428800, ADMMAX = 5368709120; // admin: sem limite de plano (teto técnico de um envio: 5 GB)
const upMax=us=>U()?.is_admin?ADMMAX:Math.min(us.max_file_bytes,MAXUP);
let FILES = [], REAL = true;
const S = { user: null, usage: null, drive: [], favs: [], got: [], pending: null };
try { S.pending = sessionStorage.getItem('psdb.pending'); } catch (e) {}
const setPending = v => { S.pending = v; try { v ? sessionStorage.setItem('psdb.pending', v) : sessionStorage.removeItem('psdb.pending'); } catch (e) {} };

/* ===== UTIL ===== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=n=>(+n||0).toLocaleString('pt-BR');
const ic=(n,c='')=>`<svg class="i ${c}"><use href="#i-${n}"/></svg>`;
const fsz=b=>b>=1073741824?(b/1073741824).toFixed(2).replace('.',',')+' GB':b>=1048576?(b/1048576).toFixed(1).replace('.',',')+' MB':Math.max(1,Math.round(b/1024))+' KB';
let tt;function toast(m,ms){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),ms||3200)}
function modal(html,sm){const m=$('#md');m.className='md'+(sm?' sm':'');m.innerHTML=`<button class="mx" data-close aria-label="Fechar">${ic('x')}</button>`+html;$('#ov').classList.add('on');document.body.style.overflow='hidden';lenis?.stop()}
function close(){$('#ov').classList.remove('on');document.body.style.overflow='';lenis?.start();CR=null}
const U=()=>S.user;
const planOf=id=>PLANS.find(p=>p.id===id)||FREE;
const dlUsed=()=>S.usage?.downloads_today||0;
const hash=s=>[...String(s)].reduce((h,c)=>(h*31+c.charCodeAt(0))|0,7);
const pubUrl=p=>p&&sb?sb.storage.from('previas').getPublicUrl(p).data.publicUrl:null;
const safeName=n=>n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w.\-]+/g,'-').replace(/-+/g,'-').slice(-80)||'arquivo';
const uid=()=>crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2);
const FMT_EXT={PSD:'PSD',PSB:'PSD',PNG:'PNG',JPG:'PNG',JPEG:'PNG',WEBP:'PNG',AI:'Vetor',EPS:'Vetor',SVG:'Vetor',PDF:'Vetor',TTF:'Fonte',OTF:'Fonte',WOFF:'Fonte',WOFF2:'Fonte',AEP:'Vídeo',MP4:'Vídeo',MOV:'Vídeo',MOGRT:'Vídeo',ZIP:'PSD',RAR:'PSD','7Z':'PSD'};
/* ===== RECONHECIMENTO AUTOMÁTICO DE CATEGORIA =====
   lê o nome do arquivo, os nomes dos arquivos dentro de um ZIP e os textos e camadas de um PSD,
   e pontua palavras-chave de cada categoria. O nome pesa mais que o conteúdo. */
const norm=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[_\-.+#()[\]{}]+/g,' ');
const CATKW=[ // [categoria, palavras que valem no nome, palavras fortes que também valem dentro do arquivo]
 ['Natal','natal natalino natalina christmas xmas noel presepio cantata','natal natalino christmas noel presepio cantata'],
 ['Ano Novo','reveillon ano novo new year virada 2027 2028 feliz ano','reveillon ano novo virada'],
 ['Igreja & Gospel','culto cultos igreja gospel louvor adoracao celula ministerio ebd ceia batismo conferencia congresso retiro pastor pastora pregacao versiculo oracao vigilia devocional jovens ump umf kids evangelica cristao crista avivamento','culto igreja gospel louvor adoracao ministerio santa ceia batismo conferencia pregacao versiculo oracao vigilia avivamento'],
 ['Shows & Artistas','show shows artista artistas cantor cantora banda dj turne tour pagode samba sertanejo funk forro piseiro trap rap lineup line up atracao atracoes ao vivo live tardezinha baile festival agenda apresentacao mc musica musical concerto arrocha','show artista cantor cantora banda pagode samba sertanejo funk forro piseiro lineup line up atracao ao vivo tardezinha baile festival turne'],
 ['Futebol','futebol jogo copa campeonato gol escalacao futsal brasileirao libertadores matchday placar torcida','futebol campeonato escalacao brasileirao libertadores matchday'],
 ['Delivery & Food','delivery cardapio menu hamburguer hamburgueria burger pizza pizzaria lanche lanchonete acai restaurante food combo sushi churrasco marmita','delivery cardapio hamburguer hamburgueria pizzaria lanchonete restaurante acai'],
 ['Mockups','mockup mockups mock up','mockup'],
 ['Fontes','fonte fontes font fonts typeface tipografia',''],
 ['Templates de Vídeo','video videos aep mogrt after effects motion intro vinheta premiere',''],
 ['Vetores & Ícones','vetor vetores vector icone icones icon icons svg eps ilustracao',''],
 ['PNG & Recortes','png recorte recortes sem fundo transparente',''],
 ['Social Media','post posts story stories feed carrossel carousel instagram reels destaque highlight social media',''],
 ['Flyers de Evento','flyer flyers evento eventos festa aniversario inauguracao palestra workshop curso convite formatura halloween carnaval junina arraia','']];
const kwRx=w=>new RegExp('(^|[^a-z0-9])('+w.split(' ').sort((x,y)=>y.length-x.length).join('|')+')(?=$|[^a-z0-9])','g');
const KWRX=CATKW.map(([c,a,b])=>[c,kwRx(a),b?kwRx(b):null]);
const EXTCAT={TTF:'Fontes',OTF:'Fontes',WOFF:'Fontes',WOFF2:'Fontes',AEP:'Templates de Vídeo',MOGRT:'Templates de Vídeo',PRPROJ:'Templates de Vídeo',MP4:'Templates de Vídeo',MOV:'Templates de Vídeo',AI:'Vetores & Ícones',EPS:'Vetores & Ícones',SVG:'Vetores & Ícones'};
const EXTFMT={PSD:'PSD',PSB:'PSD',AI:'Vetor',EPS:'Vetor',SVG:'Vetor',TTF:'Fonte',OTF:'Fonte',WOFF:'Fonte',WOFF2:'Fonte',AEP:'Vídeo',MOGRT:'Vídeo',PRPROJ:'Vídeo',MP4:'Vídeo',MOV:'Vídeo',PNG:'PNG'};
function scoreText(sc,txt,w,strong){const t=' '+norm(txt)+' ';for(const [c,a,b] of KWRX){const rx=strong?b:a;if(!rx)continue;const m=t.match(rx);if(m)sc[c]=(sc[c]||0)+Math.min(m.length,3)*w}}
const pickCat=sc=>{let best=null,bv=0;for(const [c] of CATKW)if((sc[c]||0)>bv){bv=sc[c];best=c}return best};
function guessName(name){const sc={};scoreText(sc,name,5);const ext=(name.split('.').pop()||'').toUpperCase();if(EXTCAT[ext])sc[EXTCAT[ext]]=(sc[EXTCAT[ext]]||0)+4;return pickCat(sc)}
/* nomes dos arquivos de dentro do ZIP (ficam no fim do arquivo) */
async function zipEntries(f){try{const tail=Math.min(f.size,4194304),base=f.size-tail,buf=await f.slice(base).arrayBuffer(),v=new DataView(buf),u8=new Uint8Array(buf),out=[],dec=new TextDecoder();
 let eo=-1;for(let i=buf.byteLength-22;i>=0&&i>=buf.byteLength-66000;i--)if(v.getUint32(i,true)===0x06054b50){eo=i;break}if(eo<0)return out;
 const n=v.getUint16(eo+10,true),cdSize=v.getUint32(eo+12,true);let o=eo-cdSize;if(o<0)return out;
 for(let k=0;k<n&&o+46<=buf.byteLength&&v.getUint32(o,true)===0x02014b50;k++){const nl=v.getUint16(o+28,true),xl=v.getUint16(o+30,true),cl=v.getUint16(o+32,true);
  out.push({name:dec.decode(u8.subarray(o+46,o+46+nl)),meth:v.getUint16(o+10,true),csz:v.getUint32(o+20,true),usz:v.getUint32(o+24,true),lo:v.getUint32(o+42,true)});o+=46+nl+xl+cl}return out}catch(e){return []}}
/* uma imagem de prévia de dentro do ZIP vira a capa */
async function zipImage(f,es){const im=es.filter(e=>/\.(jpe?g|png|webp)$/i.test(e.name)&&!/(__MACOSX|(^|\/)\.)/.test(e.name)&&e.usz>20000&&e.usz<25e6&&(e.meth===0||e.meth===8));if(!im.length)return null;
 const pref=im.find(e=>/(preview|previa|capa|cover|mockup|thumb|visualiza)/i.test(e.name))||im.sort((a,b)=>b.usz-a.usz)[0];
 try{const h=new DataView(await f.slice(pref.lo,pref.lo+30).arrayBuffer());if(h.getUint32(0,true)!==0x04034b50)return null;const st=pref.lo+30+h.getUint16(26,true)+h.getUint16(28,true);let blob=f.slice(st,st+pref.csz);
  if(pref.meth===8){if(typeof DecompressionStream==='undefined')return null;blob=await new Response(blob.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob()}
  return await shrink(new Blob([blob],{type:/\.png$/i.test(pref.name)?'image/png':/\.webp$/i.test(pref.name)?'image/webp':'image/jpeg'}),720)}catch(e){return null}}
/* nomes de camadas e textos de um PSD (ASCII e UTF-16) */
async function psdText(f){try{const buf=new Uint8Array(await f.slice(0,Math.min(f.size,12e6)).arrayBuffer());let out='',a='',w='';
 for(let i=0;i<buf.length;i++){const b=buf[i];if(b>=32&&b<127)a+=String.fromCharCode(b);else{if(a.length>=4)out+=a+' ';a=''}
  if(!(i&1)&&i+1<buf.length){const lo=buf[i+1];if(b===0&&(lo>=32&&lo<127||lo>=0xc0))w+=String.fromCharCode(lo);else{if(w.length>=4)out+=w+' ';w=''}}
  if(out.length>400000)break}return out}catch(e){return ''}}
/* devolve {cat, fmt, cover} reconhecidos para o arquivo */
async function autoDetect(f){const name=f.name,ext=(name.split('.').pop()||'').toUpperCase(),sc={};let fmt=EXTFMT[ext]||null,cover=null;
 scoreText(sc,name,6);if(EXTCAT[ext])sc[EXTCAT[ext]]=(sc[EXTCAT[ext]]||0)+4;
 if(ext==='ZIP'){const es=await zipEntries(f),cnt={};for(const e of es){if(/__MACOSX/.test(e.name))continue;scoreText(sc,e.name,2);const x=(e.name.split('.').pop()||'').toUpperCase();if(EXTFMT[x])cnt[EXTFMT[x]]=(cnt[EXTFMT[x]]||0)+1;if(EXTCAT[x])sc[EXTCAT[x]]=(sc[EXTCAT[x]]||0)+1}
  fmt=cnt.PSD?'PSD':cnt['Vídeo']?'Vídeo':cnt.Fonte?'Fonte':cnt.Vetor?'Vetor':cnt.PNG?'PNG':null;cover=await zipImage(f,es)}
 if(ext==='PSD'||ext==='PSB')scoreText(sc,await psdText(f),1,true);
 if(/(^|[^a-z])mock ?ups?([^a-z]|$)/.test(norm(name)))fmt='Mockup';
 return {cat:pickCat(sc),fmt,cover}}
const ERR={login_required:'Entre na sua conta para continuar.',premium_required:'Este arquivo é Premium. Assine um plano para baixar.',limit_reached:'Você atingiu o limite de downloads de hoje.',not_found:'Arquivo não encontrado.',no_credits:'Seus créditos de IA acabaram este mês.'};
const errCode=e=>{const m=String(e?.message||e||'');return Object.keys(ERR).find(k=>m.includes(k))};
function authErr(e){const m=String(e?.message||'').toLowerCase();
 if(m.includes('invalid login'))return 'E-mail ou senha incorretos.';
 if(m.includes('not confirmed'))return 'Confirme seu e-mail pelo link que enviamos antes de entrar.';
 if(m.includes('already registered')||m.includes('already been registered'))return 'Já existe uma conta com esse e-mail. Entre.';
 if(m.includes('rate')||m.includes('seconds'))return 'Muitas tentativas seguidas. Aguarde um pouco e tente de novo.';
 if(m.includes('password'))return 'Senha fraca: use no mínimo 8 caracteres.';
 return 'Não foi possível continuar agora. Tente de novo.'}

/* ===== PREFERÊNCIAS ===== */
const PDEF={accent:'azul',texto:'normal',motion:'completo',suave:true,grade:'confortavel',premium:true,ordem:'pop',perfil_publico:true,mostrar_links:true};
const P={...PDEF};try{Object.assign(P,JSON.parse(localStorage.getItem('psdb.prefs')||'{}'))}catch(e){}
const reduced=()=>P.motion==='reduzido'||matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis=null;
function setupLenis(){const want=P.suave&&!reduced()&&window.Lenis&&matchMedia('(pointer:fine)').matches;
 if(want&&!lenis){lenis=new window.Lenis({lerp:.09,smoothWheel:true});const raf=t=>{if(!lenis)return;lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
 else if(!want&&lenis){lenis.destroy();lenis=null}
 document.documentElement.style.scrollBehavior=P.suave&&!reduced()&&!lenis?'smooth':''}
function applyPrefs(){const r=document.documentElement;r.dataset.accent=P.accent;r.dataset.text=P.texto;r.dataset.motion=reduced()?'reduzido':'completo';r.dataset.grade=P.grade;setupLenis()}
const toTop=instant=>lenis?lenis.scrollTo(0,{immediate:!!instant}):window.scrollTo({top:0,behavior:instant?'instant':'smooth'});
async function savePrefs(patch,quiet){Object.assign(P,patch);try{localStorage.setItem('psdb.prefs',JSON.stringify(P))}catch(e){}applyPrefs();
 if(U()&&sb){const {error}=await sb.from('profiles').update({settings:P}).eq('id',U().id);if(error)toast('Salvo neste aparelho, mas não na sua conta. Tente de novo.');else if(!quiet)toast('Configuração salva')}else if(!quiet)toast('Configuração salva neste aparelho')}

/* ===== ARQUIVOS DO BANCO → CARTÕES ===== */
function fromDb(r,au){const h=Math.abs(hash(r.id));return {id:r.id,t:r.title,cat:r.category,fmt:r.format,pro:r.is_premium,com:r.source==='comunidade',
 aut:r.source==='comunidade'?'@'+(au[r.author_id]?.display||'criador'):'Equipe PSD Brasil',handle:au[r.author_id]?.handle||'',auname:au[r.author_id]?.name||'',auav:au[r.author_id]?.avatar_path||'',aupub:au[r.author_id]?.pub!==false,auver:!!au[r.author_id]?.verified,aurt:Number(au[r.author_id]?.rating||0),aurn:Number(au[r.author_id]?.ratings||0),big:r.title.split(/\s+/)[0],sub:r.category,lay:[0,1,3,2][h%4],pal:h%PAL.length,ra:'4/5',
 dl:r.downloads,size:Math.max(.1,+(r.size_bytes/1048576).toFixed(1)),date:-new Date(r.created_at).getTime(),prev:pubUrl(r.preview_path),status:r.status,author_id:r.author_id,feat:!!r.featured,desc:r.description||'',tags:r.tags||[]}}
async function loadPlans(){if(!sb)return;const {data,error}=await sb.from('plans').select('*').order('sort');if(error||!data?.length||!('features' in data[0]))return;
 const money=c=>(c/100).toFixed(2).replace('.',','),mxs=b=>b>=1073741824?Math.round(b/1073741824)+' GB':Math.round(b/1048576)+' MB';
 const map=r=>({id:r.id,n:r.name,d:r.tagline||'',p:money(r.price_cents),dia:money(Math.ceil(r.price_cents/30)),dl:r.daily_downloads,ia:r.ai_credits,gb:Math.round(r.drive_bytes/1073741824),mx:mxs(r.max_file_bytes),mxb:Math.round(r.max_file_bytes/1048576),pop:r.popular?1:0,or:r.id==='business'?1:0,seats:r.team_seats||1,lim:{...(LIMDEF[r.id]||{}),...(r.limits||{})},f:(r.features||[]).map(x=>({t:x.t,soon:!!x.soon}))});
 const g=data.find(r=>r.id==='gratis');if(g)Object.assign(FREE,map(g));PLANS.splice(0,PLANS.length,...data.filter(r=>r.id!=='gratis').map(map))}
async function loadCatalog(){if(!sb)return;
 const me=(await sb.auth.getSession()).data.session?.user?.id;
 const {data:all,error}=await sb.from('files').select('*').order('featured',{ascending:false}).order('created_at',{ascending:false}).limit(1000);
 if(error||!all)return;
 const data=all.filter(r=>r.status==='publicado'||(me&&r.author_id===me&&r.status==='em_analise'));
 const ids=[...new Set(data.map(r=>r.author_id).filter(Boolean))],au={};
 if(ids.length){const {data:a}=await sb.from('authors').select('id,display,handle,name,avatar_path,pub,verified,rating,ratings').in('id',ids);(a||[]).forEach(x=>au[x.id]=x)}
 FILES=data.map(r=>fromDb(r,au));REAL=true;CATREADY=true}
let CATREADY=false;
async function loadUser(session){
 if(!session){Object.assign(S,{user:null,usage:null,drive:[],favs:[],got:[]});return}
 const id=session.user.id;
 const [p,u,d,f,g]=await Promise.all([sb.from('profiles').select('*').eq('id',id).maybeSingle(),sb.rpc('my_usage'),
  sb.from('drive_items').select('*').order('created_at',{ascending:false}),sb.from('favorites').select('file_id'),
  sb.from('downloads').select('file_id').order('created_at',{ascending:false}).limit(300)]);
 const pd=p.data||{};S.user={id,email:session.user.email,name:pd.name||session.user.email.split('@')[0],role:pd.role||'Designer',created_at:pd.created_at||session.user.created_at,handle:pd.handle||'',bio:pd.bio||'',location:pd.location||'',avatar_path:pd.avatar_path||null,banner_path:pd.banner_path||null,links:pd.links||{},plan:'gratis',credits:0,is_admin:false,can_upload:pd.can_upload!==false,can_publish:pd.can_publish!==false};
 S.usage=u.data||null;if(S.usage){S.user.plan=S.usage.plan;S.user.credits=S.usage.credits;S.user.is_admin=!!S.usage.is_admin}
 if(pd.settings&&Object.keys(pd.settings).length){Object.assign(P,pd.settings);try{localStorage.setItem('psdb.prefs',JSON.stringify(P))}catch(e){}applyPrefs()}
 S.drive=(d.data||[]).map(x=>({...x,th:pubUrl(x.thumb_path)}));S.favs=(f.data||[]).map(x=>x.file_id);S.got=[...new Set((g.data||[]).map(x=>x.file_id))]}

/* ===== THUMB ===== */
function th(f,ra){if(f.prev)return `<div class="th ph" style="aspect-ratio:${ra||f.ra};background-image:url('${esc(f.prev)}')" role="img" aria-label="${esc(f.t||'')}"></div>`;
const p=PAL[f.pal],st=`--a:${p[0]};--b:${p[1]};--i:${p[2]};--c:${p[3]};aspect-ratio:${ra||f.ra}`,B=esc(f.big),s=esc(f.sub||'');
const inner=[`<i class="gl"></i><small>${s}</small><b>${B}</b>${f.fmt?`<em>${f.fmt==='PSD'?'PSD editável':esc(f.fmt)}</em>`:''}`,
`<span class="ck">${s}</span><i class="bd"></i><b>${B}</b><small>${esc(f.cat)}</small>`,
`<i class="cl"></i><i class="dt"></i><b>${B}</b><small>${s}</small>`,
`<i class="fr"></i><small>${s}</small><b>${B}</b>`,
`<div class="dv"><i>${B}</i></div><small>${s}</small>`,
`<b>Aa</b><small>${B}</small><code>ABCDEFG abcdefg 0123</code>`][f.lay];
return `<div class="th l${f.lay}" style="${st}">${inner}</div>`}
const autor=f=>(f.com?(f.aupub&&f.author_id?`<a class="au" href="#@${esc(f.handle||f.author_id)}" data-close>${esc(f.handle?'@'+f.handle:(f.auname||f.aut))}</a>`:esc(f.aut)):'<span class="vf">✔</span> Equipe PSD Brasil')+(isTop(f.aurt,f.aurn)?lu('award','topi'):'');
const lic=f=>f.status==='em_analise'?`<span class="tag rev">Em análise · só você vê</span>`:f.pro?`<span class="tag pro">${ic('crown')}Premium</span>`:`<span class="tag free">Grátis</span>`;
function card(f){return `<article class="card" data-id="${esc(f.id)}" tabindex="0"><div style="position:relative"><span class="lic">${lic(f)}</span>${th(f)}</div><div class="cm"><h3>${esc(f.t)}</h3><div class="tg">${f.feat?'<span class="tag" style="background:rgba(255,210,31,.15);color:var(--ye)">★ Destaque</span>':''}<span class="tag fmt">${esc(f.fmt)}</span><span class="tag fmt">${esc(f.cat)}</span></div><div class="row"><span>${autor(f)}</span><span>${ic('dl')} ${nf(f.dl)}</span></div></div></article>`}
const demoNote=()=>'';

/* ===== HEADER ===== */
const pubPerfil=p=>p&&sb?sb.storage.from('perfis').getPublicUrl(p).data.publicUrl:'';
const initial=n=>esc((n||'?').trim()[0]?.toUpperCase()||'?');
function renderActs(){const u=U(),a=$('#acts');if(!u){a.innerHTML=`<a class="btn gh icb" href="#config" aria-label="Configurações" title="Configurações">${ic('gear')}</a><a class="btn" href="#entrar">Entrar</a><a class="btn go hide-md" href="#cadastrar">Cadastre-se grátis</a>`;return}
const p=planOf(u.plan),av=u.avatar_path?` style="background:center/cover url('${esc(pubPerfil(u.avatar_path))}');color:transparent"`:'';
a.innerHTML=`${u.is_admin?`<a class="btn sm hide-md" href="#admin">Admin</a>`:''}${u.is_admin?'':u.plan==='gratis'?`<a class="btn ye sm hide-md" href="#planos">${ic('crown')}Seja Premium</a>`:`<span class="pbadge pro hide-md">${esc(p.n)}</span>`}<a class="btn sm hide-md" href="#enviar">${ic('up')}Enviar</a><a class="btn sm gh icb" href="#config" aria-label="Configurações" title="Configurações">${ic('gear')}</a><a class="av" href="#conta" aria-label="Minha conta"${av}>${initial(u.name)}</a>`}
$('#burger').onclick=()=>$('#nav').classList.toggle('open');
const goSearch=(q,f)=>{F.q=q||'';if(f!==undefined)F.fmt=f?[f]:[];if(location.hash==='#arquivos')render();else location.hash='arquivos'};
$('#hsearch').onsubmit=e=>{e.preventDefault();goSearch($('#hq').value,$('#hf').value)};
$('#msearch').onsubmit=e=>{e.preventDefault();goSearch($('#mq').value)};

/* ===== HOME ===== */
const PSDEMO=[[0,'flyer-culto-jovens.psd',['Título JOVENS','Data e horário','Selo PSD editável','Luz de fundo','Fundo']],[1,'natal-em-familia.psd',['Título NATAL','Faixa diagonal','Cantata 24/12','Brilho','Fundo']],[2,'reveillon-2027.psd',['Título 2027','Réveillon','Selo PSD editável','Brilho dourado','Fundo']],[3,'agenda-turne-verao.psd',['Título AGENDA','Turnê de verão','Moldura','Fundo']],[4,'mockup-camiseta.psd',['Sua arte aqui','Camiseta','Sombra','Fundo']]];
const TOOLSVG=['<path d="M5 3l14 8-6 2-2 6z"/>','<rect x="4" y="4" width="16" height="16" stroke-dasharray="3 2"/>','<path d="M6 3v13h13M3 6h13v13"/>','<path d="M4 20l6-6m3-9 6 6-7 7-6-6z"/>','<path d="M5 6V4h14v2M12 4v16M9 20h6"/>','<path d="M12 3l3 6-3 12-3-12zM12 13v2"/>','<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'];
const eye='<svg class="ey" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
function psLayers(d){const p=PAL[d.f.pal]||PAL[1];return d.ly.map((n,j)=>`<div class="ly${j===0?' on':''}">${eye}<b style="background:${j===0?'#3a4356':j===d.ly.length-1?p[0]:p[j%2?1:3]}">${j===0?'T':''}</b><span>${esc(n)}</span></div>`).join('')}
let psI=0,psT=null;
const psList=()=>{const real=REAL?FILES.filter(f=>f.prev).slice(0,8):[];return real.length?real.map(f=>({f,file:safeName(f.t).toLowerCase().slice(0,40)+'.psd',ly:['Título '+f.t.split(/\s+/)[0],'Textos','Imagem principal','Fundo']})):PSDEMO.map(d=>({f:DEMO[d[0]],file:d[1],ly:d[2]}))};
function renderPS(){const L=psList();psI=psI%L.length;const d=L[psI],box=$('#ps');if(!box)return;
box.innerHTML=`<div class="ptop"><span class="ico">Ps</span><span class="tab" id="pstab">${esc(d.file)} @ 66,7% (RGB/8)</span></div><div class="tools">${TOOLSVG.map((t,i)=>`<span class="${i===1?'on':''}"><svg viewBox="0 0 24 24">${t}</svg></span>`).join('')}<div class="sw2"><i></i><i></i></div></div><div class="cv"><i class="gd"></i><i class="gd h"></i><div class="art" id="psart">${th(d.f,'4/5')}<i class="sl"></i></div><svg class="cur" viewBox="0 0 24 24"><path d="M5 3l14 8-6 2-2 6z" fill="#fff" stroke="#0b1220" stroke-width="1.4" stroke-linejoin="round"/></svg></div><div class="lay"><h5>Camadas <span class="mu">100%</span></h5><div id="psly">${psLayers(d)}</div><div class="pal"><span>Paleta PSD Brasil</span><div>${['#0fbf5c','#ffd21f','#0d2a8a','#31a8ff','#ffffff'].map(c=>`<i style="background:${c}"></i>`).join('')}</div></div></div><div class="pst"><span>66,67%</span><span>1080 × 1350 px · 72 ppi</span><span class="hide-md">RGB/8</span></div>`;
if(psT)return;
psT=setInterval(()=>{const art=$('#psart');if(reduced()||!art||!$('[data-view=inicio]').classList.contains('on')||document.hidden)return;art.classList.add('out');
 setTimeout(()=>{const L=psList();psI=(psI+1)%L.length;const d=L[psI];art.innerHTML=th(d.f,'4/5')+'<i class="sl"></i>';$('#pstab').textContent=`${d.file} @ 66,7% (RGB/8)`;$('#psly').innerHTML=psLayers(d);art.classList.remove('out')},450)},3800)}
function renderHome(){
const hc=$('#hcount');if(hc)hc.innerHTML=FILES.length?`<b>${nf(FILES.length)} arquivo${FILES.length>1?'s':''}</b><span>prontos para editar</span>`:'<b>PSD em camadas</b><span>pronto para o Photoshop</span>';
$('#trend').innerHTML=TREND.map(t=>`<a href="#arquivos" data-q="${t}">${t}</a>`).join('');
renderPS();
const feat=FILES.slice(0,12),news=[...FILES].sort((a,b)=>a.date-b.date).slice(0,14);
const emptyF=`<div class="empty">${CATREADY?`Ainda não há arquivos publicados. <a class="lnk" href="#enviar">Envie o primeiro</a>.`:'Carregando arquivos…'}</div>`;
const newsBox=!news.length?`<div class="wrap">${emptyF}</div>`:news.length<6?`<div class="wrap"><div class="grid">${news.map(card).join('')}</div></div>`:`<div class="mq" aria-label="Arquivos mais recentes"><div class="mq-t">${[...news,...news].map(card).join('')}</div></div>`;
$('#home').innerHTML=`
<div class="sec" style="padding:56px 0 8px"><div class="wrap"><div class="sh"><div><h2>Acabaram de chegar</h2><p>Os PSDs mais novos do PSD Brasil, direto para você editar.</p></div><a class="btn" href="#arquivos" data-sortnew>Ver novidades ${ic('arrow')}</a></div></div>
${newsBox}</div>
<div class="sec"><div class="wrap"><div class="sh"><div><h2>Categorias</h2><p>Do flyer de culto ao mockup de embalagem: encontre o arquivo certo e edite no Photoshop.</p></div><a class="btn" href="#arquivos">Ver todos os arquivos ${ic('arrow')}</a></div>
<div class="cats">${CATS.map(c=>{const n=FILES.filter(f=>f.cat===c[0]).length;return `<a class="cat" href="#arquivos" data-cat="${esc(c[0])}">${th({big:CATW[c[0]]||c[0].split(' ')[0],sub:'',cat:c[0],fmt:'',pal:c[2],lay:c[3]===4?0:c[3],ra:''},'16/10')}<div class="n"><strong>${esc(c[0])}</strong><span>${n?nf(n)+' arquivo'+(n>1?'s':''):'Nenhum ainda'}</span></div></a>`}).join('')}</div></div></div>
<div class="sec alt"><div class="wrap"><div class="sh"><div><h2>Em destaque</h2><p>Os arquivos mais baixados da equipe e da comunidade.</p></div><div class="chips" id="hchips">${['Todos','Grátis','Premium','Comunidade'].map((c,i)=>`<button class="chip${i?'':' on'}" data-hf="${i}">${c}</button>`).join('')}</div></div>${demoNote()}<div class="grid" id="hgrid">${feat.length?feat.map(card).join(''):emptyF}</div><div style="text-align:center;margin-top:10px"><a class="btn pri" href="#arquivos">Explorar todos os arquivos</a></div></div></div>
<div class="sec"><div class="wrap"><div class="sh"><div><h2>Envie seus PSDs para a comunidade</h2><p>Guarde seus arquivos no Drive e publique os melhores para outros designers baixarem.</p></div><a class="btn go" href="#enviar">${ic('up')}Enviar arquivos</a></div>
<div class="steps"><div class="st">${ic('up')}<h3>Envie para o seu Drive</h3><p>Arraste PSDs, PNGs, fontes e mockups. Seus arquivos ficam organizados e privados.</p></div><div class="st">${ic('users')}<h3>Publique na comunidade</h3><p>Escolha título, categoria e se o arquivo é grátis ou Premium. A equipe revisa antes de publicar.</p></div><div class="st">${ic('user')}<h3>Mostre seu perfil</h3><p>Foto, banner, bio e seus links de contato numa página com todos os arquivos que você publicou.</p></div></div></div></div>
<div class="sec alt"><div class="wrap band2"><div><span class="soonb">${ic('lock')}Em breve</span><h2 style="margin-top:14px">Agentes de IA e modelos de sites</h2><p class="mu" style="font-size:17px">Estamos preparando agentes que escrevem legendas, organizam briefings e criam paletas, e modelos de sites prontos para editar e entregar ao cliente.</p><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><a class="btn" href="#agentes">Agentes de IA</a><a class="btn" href="#sites">Modelos de sites</a></div></div><div class="bf" style="border-radius:16px;padding-bottom:10px"><div class="dots"><i></i><i></i><i></i></div>${siteThumb(SITES[2])}</div></div></div>
<div class="sec"><div class="wrap"><div class="sh"><div><h2>Escolha seu plano</h2><p>Comece grátis e faça upgrade quando precisar de mais downloads, créditos de IA e espaço no Drive.</p></div><a class="btn" href="#planos">Comparar planos</a></div>${plansHTML()}</div></div>
<div class="sec alt"><div class="wrap"><h2 style="margin-bottom:12px">Perguntas frequentes</h2><div class="faq">${FAQ.map(q=>`<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}</div></div></div>
<div class="sec"><div class="wrap"><div class="cta"><h2>Crie sua conta grátis e comece a baixar hoje</h2><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn go" href="#cadastrar">Criar conta grátis</a><a class="btn" href="#planos">Ver planos</a></div></div></div></div>`;
$('#hchips').onclick=e=>{const b=e.target.closest('[data-hf]');if(!b)return;$$('#hchips .chip').forEach(c=>c.classList.toggle('on',c===b));const k=+b.dataset.hf;const l=FILES.filter(f=>k===0||(k===1&&!f.pro)||(k===2&&f.pro)||(k===3&&f.com)).slice(0,12);$('#hgrid').innerHTML=l.length?l.map(card).join(''):'<div class="empty">Nada por aqui ainda.</div>'}}

/* ===== PLANOS ===== */
function plansHTML(){const u=U(),cur=u&&u.plan;
return `<div class="fbar"><div><h3>Grátis</h3><div class="mu" style="font-size:14px">R$ 0 para sempre</div></div><ul>${FREE.f.map(feat).map(x=>`<li>${ic('check')}<span>${esc(x.t)}${x.soon?' <em class="sn">em breve</em>':''}</span></li>`).join('')}</ul>${cur==='gratis'?'<span class="pbadge">Seu plano atual</span>':u?'':'<a class="btn go" href="#cadastrar">Criar conta grátis</a>'}</div>
<p class="swh">Deslize para ver todos os planos ${ic('arrow')}</p><div class="plans">${PLANS.map(p=>`<div class="pl${p.pop?' pop':''}">${p.pop?`<span class="pb">${ic('crown')}Mais popular</span>`:''}<h3>${p.n}</h3><div class="ds${p.or?' or':''}">${esc(p.d)}</div><div class="pr"><span class="rs">R$</span><b>${p.p}</b><span class="mo">/mês</span></div><div class="pd">Menos de <b>R$ ${p.dia}</b> por dia</div><button class="btn ${p.pop?'pri':''} w100" data-plan="${p.id}">${cur===p.id?'Plano atual':u?'Assinar '+p.n.replace('Premium ',''):'Entre ou cadastre-se'}</button><hr><h4>Inclui:</h4><ul>${p.f.map(feat).map(x=>`<li${x.soon?' class="soon"':''}>${ic('check')}<span>${esc(x.t)}${x.soon?' <em class="sn">em breve</em>':''}</span></li>`).join('')}</ul></div>`).join('')}</div><p class="mu" style="font-size:13px;margin-top:12px">Itens com o selo <em class="sn">em breve</em> estão em construção e entram no seu plano assim que forem lançados, sem custo extra.</p>`}
function cmpRows(){const all=[FREE,...PLANS],L=k=>all.map(p=>p.lim?.[k]),yes=v=>v?'✔':'—',num=v=>v===-1?'Sem limite':v?nf(v):'—',SN=' <em class="sn">em breve</em>';
 return [['Downloads por dia',...all.map(p=>p.seats>1?`${p.dl} (equipe)`:p.id==='gratis'?p.dl+'*':p.dl)],['Arquivos Premium',...all.map(p=>yes(p.id!=='gratis'))],['Drive',...all.map(p=>p.gb+' GB')],['Tamanho máximo por arquivo',...all.map(p=>p.mx)],['Pessoas na conta',...all.map(p=>p.seats>1?'Até '+p.seats:'1')],['Downloads, créditos e Drive compartilhados',...all.map(p=>yes(p.seats>1))],['Histórico da equipe',...L('team_history').map(yes)],['Site sem anúncios',...L('no_ads').map(yes)],['Créditos de IA por mês'+SN,...all.map(p=>nf(p.ia))],['Gestão de clientes'+SN,...L('clients').map(num)],['Projetos por mês'+SN,...L('projects').map(num)],['Orçamentos por mês'+SN,...L('budgets').map(num)],['Marcas e personagens'+SN,...all.map(p=>p.lim?.brands?(p.lim.brands===-1?'Sem limite':nf(p.lim.brands)+' e '+nf(p.lim.characters)):'—')],['Academy'+SN,...L('academy').map(yes)]]}
function renderPlanos(){const rows=cmpRows();
$('[data-view=planos]').innerHTML=`<div class="wrap pg"><div class="ph"><div><h1>Planos PSD Brasil</h1><p>Todos os planos Premium liberam o catálogo inteiro. Escolha pelo volume de downloads, créditos de IA e espaço no Drive.</p></div></div>${plansHTML()}
<h2 style="font-size:28px;margin:56px 0 16px">Compare os planos</h2><p class="swh">Arraste a tabela para o lado ${ic('arrow')}</p><div class="scroll"><table class="cmp"><thead><tr><th>Recurso</th>${[FREE,...PLANS].map((p,i)=>`<th${p.pop?' class="hl"':''}>${esc(p.n.replace('Premium ',''))}${p.id==='gratis'?'':`<small>R$ ${p.p}</small>`}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td${i&&[FREE,...PLANS][i-1]?.pop?' class="hl"':''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="mu" style="font-size:13px">* No plano Grátis, só arquivos marcados como Grátis. Plano pago vale pelo período contratado; ao vencer sem renovação, a conta volta para o Grátis e nada do seu Drive é apagado.</p>
<div class="faq" style="margin-top:40px">${FAQ.slice(0,5).map(q=>`<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}</div></div>`}
let CPN=null;
const priceCents=p=>Math.round(parseFloat(String(p.p).replace(/\./g,'').replace(',','.'))*100);
const brl=c=>(c/100).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
function choosePlan(id){const u=U();if(!u){setPending(id);location.hash='cadastrar';return}
const p=planOf(id);if(u.plan===id){location.hash='conta';return}CPN=null;drawCheckout(p)}
function drawCheckout(p){const c=priceCents(p),d=CPN?Math.round(c*(100-CPN.pct)/100):c,subj=encodeURIComponent('Assinatura '+p.n+(CPN?' com cupom '+CPN.code:''));
modal(`<h2 style="font-size:24px;padding-right:40px">Assinar ${p.n}</h2><div class="pr" style="margin:16px 0 4px">${CPN?`<s class="old">R$ ${p.p}</s>`:''}<span class="rs">R$</span><b>${brl(d)}</b><span class="mo">/mês</span></div>${CPN?`<div class="cpn-ok">${lu('ticket')}Cupom ${esc(CPN.code)} aplicado · ${CPN.pct}% de desconto</div>`:''}<div class="pd">Menos de <b>R$ ${brl(Math.ceil(d/30))}</b> por dia · cancele quando quiser</div><ul style="padding-left:18px;color:#cdd6e6;font-size:15px">${p.f.slice(0,4).map(x=>`<li>${esc(feat(x).t)}</li>`).join('')}</ul>
<form id="fcpn" class="cpn" data-plan="${p.id}" novalidate><label for="cpc">Cupom de desconto</label><div class="cpn-r"><input class="in" id="cpc" placeholder="Digite o cupom" value="${CPN?esc(CPN.code):''}" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="btn">${CPN?'Trocar':'Aplicar'}</button></div><div class="err" id="cperr" role="alert"></div></form>
<div class="note ye">O pagamento por PIX e cartão está sendo integrado. ${CFG.contato?`Para assinar agora, fale com a equipe: <b><a class="lnk" href="mailto:${esc(CFG.contato)}?subject=${subj}">${esc(CFG.contato)}</a></b>${CPN?` e informe o cupom <b>${esc(CPN.code)}</b>`:''}.`:'Em breve você assina direto por aqui.'}</div><button class="btn w100" style="margin-top:16px" data-close>Entendi</button>`,1)}
async function applyCoupon(planId){const code=$('#cpc').value.replace(/\s/g,'').toUpperCase(),p=planOf(planId);if(!code){CPN=null;return drawCheckout(p)}
 const b=$('#fcpn button');b.disabled=true;const {data,error}=await sb.rpc('check_coupon',{p_code:code});b.disabled=false;
 if(error||!data){$('#cperr').textContent='Cupom inválido ou expirado.';return}CPN={code,pct:data};drawCheckout(p);toast(`Cupom aplicado: ${data}% de desconto`)}

/* ===== CATÁLOGO ===== */
const F={q:'',fmt:[],lic:'',src:'',cat:'',sort:'pop'};
function filtered(){const q=F.q.trim().toLowerCase();let l=FILES.filter(f=>(!q||(f.t+' '+f.cat+' '+f.big+' '+(f.tags||[]).join(' ')+' '+(f.auname||'')+' '+f.aut+' @'+(f.handle||'')).toLowerCase().includes(q))&&(!F.fmt.length||F.fmt.includes(f.fmt))&&(!F.lic||(F.lic==='pro')===f.pro)&&(!F.src||(F.src==='comunidade')===f.com)&&(!F.cat||f.cat===F.cat)&&(P.premium||!f.pro));
return F.sort==='pop'?l.sort((a,b)=>b.dl-a.dl):F.sort==='new'?l.sort((a,b)=>a.date-b.date):l.sort((a,b)=>a.t.localeCompare(b.t))}
function renderArquivos(){const v=$('[data-view=arquivos]'),fm=['PSD','PNG','Vetor','Mockup','Fonte','Vídeo'],cnt=k=>FILES.filter(f=>f.fmt===k).length;
v.innerHTML=`<div class="wrap"><div class="cg"><aside class="side" id="side">
<div><h4>Formato</h4>${fm.map(k=>`<label class="opt"><input type="checkbox" data-fmt="${k}" ${F.fmt.includes(k)?'checked':''}>${k}<span class="c">${cnt(k)}</span></label>`).join('')}</div>
<div><h4>Licença</h4>${[['','Todas'],['free','Grátis'],['pro','Premium']].map(o=>`<label class="opt"><input type="radio" name="lic" value="${o[0]}" ${F.lic===o[0]?'checked':''}>${o[1]}</label>`).join('')}</div>
<div><h4>Quem enviou</h4>${[['','Todos'],['equipe','Equipe PSD Brasil'],['comunidade','Comunidade']].map(o=>`<label class="opt"><input type="radio" name="src" value="${o[0]}" ${F.src===o[0]?'checked':''}>${o[1]}</label>`).join('')}</div>
<div><h4>Categoria</h4><select class="sel w100" id="fcat"><option value="">Todas</option>${CATS.map(c=>`<option ${F.cat===c[0]?'selected':''}>${esc(c[0])}</option>`).join('')}</select></div>
<button class="btn sm" id="fclr">Limpar filtros</button></aside>
<div><div class="tb"><div><h1 style="font-size:30px;font-weight:900;font-stretch:115%">${F.q?`Resultados para “${esc(F.q)}”`:F.cat?esc(F.cat):'Todos os arquivos'}</h1><div class="mu" style="font-size:14px" id="fcount"></div></div><div style="display:flex;gap:8px"><button class="btn fbtn" id="fbtn">Filtros</button><select class="sel" id="fsort" aria-label="Ordenar"><option value="pop">Mais baixados</option><option value="new">Mais recentes</option><option value="az">A–Z</option></select></div></div>

${demoNote()}<div id="fcre"></div><div class="grid" id="fgrid"></div><div id="fdrv"></div></div></div></div>`;
$('#fsort').value=F.sort;drawGrid()}
function drawGrid(){const l=filtered(),q=F.q.trim().toLowerCase();findCreators(F.q);
 const dr=q&&U()?S.drive.filter(d=>!d.file_id&&d.name.toLowerCase().includes(q)):[];
 $('#fcount').textContent=nf(l.length)+' arquivo'+(l.length===1?'':'s')+(dr.length?` · ${dr.length} no seu Drive`:'');
 $('#fgrid').innerHTML=(l.length?l.map(card).join(''):`<div class="empty">${!CATREADY?'Carregando arquivos…':FILES.length?'Nenhum arquivo encontrado. Tente outra busca ou limpe os filtros.':`Ainda não há arquivos publicados. <a class="lnk" href="#enviar">Envie o primeiro</a>.`}</div>`);
 const fd=$('#fdrv');if(fd)fd.innerHTML=dr.length?`<div class="drs"><h3>No seu Drive <small>privado, só você vê</small></h3><div class="fl2">${dr.map(driveRow).join('')}</div></div>`:''}

/* ===== DETALHE + DOWNLOAD ===== */
function openFile(id){const f=FILES.find(x=>x.id===id);if(!f)return;const u=U(),p=u&&planOf(u.plan),fav=S.favs.includes(id),lim=S.usage?.daily_downloads??p?.dl;
let act,note='';
if(!u){act=`<a class="btn go w100" href="#cadastrar" data-close>Cadastre-se grátis para baixar</a>`;note=`<div class="lim">Já tem conta? <a class="lnk" href="#entrar" data-close>Entrar</a></div>`}
else if(f.demo){act=`<button class="btn w100" disabled>Arquivo de exemplo</button>`;note=`<div class="note">Este cartão é só um exemplo. Os arquivos reais aparecem no catálogo assim que forem publicados.</div>`}
else if(f.pro&&!S.usage?.premium_access&&!u.is_admin&&f.author_id!==u.id){act=`<button class="btn ye w100" data-goplans>${ic('crown')}Assine para baixar — a partir de R$ 34,90</button>`;note=`<div class="note">Este é um arquivo Premium. No plano Grátis você baixa só arquivos marcados como Grátis.</div>`}
else if(u.is_admin){act=`<button class="btn pri w100" data-dl="${esc(id)}">${ic('dl')}Baixar arquivo</button>`;note=`<div class="lim">Conta da equipe: download sem limite</div>`}
else{const left=lim-dlUsed(),again=S.got.includes(id);act=(left>0||again)?`<button class="btn pri w100" data-dl="${esc(id)}">${ic('dl')}Baixar arquivo</button>`:`<button class="btn w100" disabled>Limite diário atingido</button>`;note=`<div class="lim">${Math.max(0,left)} de ${lim} downloads restantes hoje${again?' · baixar de novo em 24h não conta':''}</div>`}
modal(`<div class="dg"><div class="pv">${th(f)}</div><div class="inf"><div style="display:flex;gap:8px;flex-wrap:wrap">${lic(f)}<span class="tag fmt">${esc(f.fmt)}</span></div><h2 style="margin-top:12px">${esc(f.t)}</h2>${f.desc?`<p class="mu" style="margin:10px 0 0;white-space:pre-line">${esc(f.desc)}</p>`:''}
${upBox(f)}<dl class="kv"><dt>Categoria</dt><dd>${esc(f.cat)}</dd><dt>Formato</dt><dd>${f.fmt==='PSD'?'Photoshop (.psd) com camadas':f.fmt==='Vídeo'?'Template de vídeo':esc(f.fmt)}</dd><dt>Tamanho</dt><dd>${String(f.size).replace('.',',')} MB</dd><dt>Downloads</dt><dd>${nf(f.dl)}</dd><dt>Licença</dt><dd>Uso pessoal e comercial</dd></dl>
${act}${note}<button class="btn gh w100" style="margin-top:10px" data-fav="${esc(id)}">${ic('heart')}${fav?'Remover dos favoritos':'Salvar nos favoritos'}</button></div></div>`)}
async function doDownload(id){const f=FILES.find(x=>x.id===id);const b=$('[data-dl]');if(b){b.disabled=true;b.textContent='Preparando…'}
 const {data,error}=await sb.rpc('register_download',{p_file:id});
 if(error){toast(ERR[errCode(error)]||'Não foi possível baixar agora. Tente de novo.');openFile(id);return}
 let link;if(data.storage==='b2'){try{link=await fileLink(data.bucket,data.path,data.path.split('/').pop())}catch(e){toast('Não foi possível gerar o link do arquivo. Tente de novo.');openFile(id);return}}
 else{const {data:s,error:e2}=await sb.storage.from(data.bucket).createSignedUrl(data.path,300,{download:true});if(e2||!s){toast('Não foi possível gerar o link do arquivo. Tente de novo.');openFile(id);return}link=s.signedUrl}
 if(S.usage&&!U()?.is_admin)S.usage.downloads_today=Math.max(0,S.usage.daily_downloads-data.remaining);
 if(!S.got.includes(id)){S.got.unshift(id);if(f)f.dl++}
 location.href=link;toast('Download iniciado');openFile(id)}
async function toggleFav(id){if(!U()){close();location.hash='entrar';return}
 const on=S.favs.includes(id);
 const {error}=on?await sb.from('favorites').delete().eq('file_id',id).eq('user_id',U().id):await sb.from('favorites').insert({file_id:id});
 if(error){toast('Não foi possível salvar agora.');return}
 on?S.favs.splice(S.favs.indexOf(id),1):S.favs.unshift(id);toast(on?'Removido dos favoritos':'Salvo nos favoritos');openFile(id)}

/* ===== AUTH ===== */
const googleIco=`<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.2-.1-2.3-.4-3.5z"/></svg>`;
const gBtn=t=>CFG.google?`<button type="button" class="btn w100" data-google>${googleIco}${t}</button><div class="orc">ou com e-mail</div>`:'';
function authSide(t){return `<div class="ab"><div><img src="img/logo.webp" alt="PSD Brasil" width="560" height="180"><h2>${t}</h2><ul><li>${ic('check')}PSDs, mockups, fontes e PNGs editáveis</li><li>${ic('check')}Arquivos grátis para começar hoje</li><li>${ic('check')}Drive para guardar e publicar seus PSDs</li></ul></div><div class="mini">${DEMO.slice(0,4).map(f=>th(f,'4/5')).join('')}</div></div>`}
function renderEntrar(){$('[data-view=entrar]').innerHTML=`<div class="auth">${authSide('Bem-vindo de volta')}<div class="af"><form class="fc" id="flogin" novalidate><h1>Entrar</h1><p class="s">Ainda não tem conta? <a class="lnk" href="#cadastrar">Cadastre-se grátis</a></p>
${gBtn('Continuar com Google')}
<div class="fl"><label for="le">E-mail</label><input class="in" id="le" type="email" autocomplete="email" placeholder="voce@email.com"></div>
<div class="fl"><label for="lp">Senha</label><div class="pw"><input class="in" id="lp" type="password" autocomplete="current-password" placeholder="Sua senha"><button type="button" data-eye aria-label="Mostrar senha" title="Mostrar senha"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button></div></div>
<div style="text-align:right;margin:-4px 0 6px"><a class="lnk" href="#entrar" id="forgot" style="font-size:14px">Esqueci minha senha</a></div>
<div class="err" id="lerr" role="alert"></div><button class="btn pri w100" id="lbtn">Entrar</button></form></div></div>`}
function renderCadastrar(){const pend=S.pending&&planOf(S.pending);$('[data-view=cadastrar]').innerHTML=`<div class="auth">${authSide('Crie sua conta grátis')}<div class="af"><form class="fc" id="fsign" novalidate><h1>Criar conta</h1><p class="s">Já tem conta? <a class="lnk" href="#entrar">Entrar</a></p>
${pend?`<div class="note ye" style="margin:-8px 0 16px">Depois do cadastro você continua para o <b>${pend.n}</b>.</div>`:''}
${gBtn('Cadastrar com Google')}
<div class="fl"><label for="sn">Nome</label><input class="in" id="sn" autocomplete="name" placeholder="Seu nome"></div>
<div class="fl"><label for="se">E-mail</label><input class="in" id="se" type="email" autocomplete="email" placeholder="voce@email.com"></div>
<div class="fl"><label for="sp">Senha</label><div class="pw"><input class="in" id="sp" type="password" autocomplete="new-password" placeholder="Mínimo de 8 caracteres"><button type="button" data-eye aria-label="Mostrar senha" title="Mostrar senha"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button></div></div>
<div class="fl"><label for="sr">Você é</label><select class="in" id="sr"><option>Designer</option><option>Social media</option><option>Agência ou estúdio</option><option>Igreja ou ministério</option><option>Estudante</option></select></div>
<label class="chk"><input type="checkbox" id="st"><span>Li e aceito os <a href="#termos" target="_blank">Termos de uso</a> e a <a href="#privacidade" target="_blank">Política de privacidade</a></span></label>
<div class="err" id="serr" role="alert"></div><button class="btn go w100" id="sbtn">Criar conta grátis</button></form></div></div>`}
const okMail=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
function newPassModal(){modal(`<h2 style="font-size:24px;padding-right:40px">Criar nova senha</h2><form id="fnew" novalidate><div class="fl" style="margin-top:16px"><label for="np">Nova senha</label><input class="in" id="np" type="password" autocomplete="new-password" placeholder="Mínimo de 8 caracteres"></div><div class="err" id="nerr" role="alert"></div><button class="btn pri w100">Salvar nova senha</button></form>`,1)}

/* ===== AGENTES ===== */
function lockPage(view,t,d,items){$(`[data-view=${view}]`).innerHTML=`<div class="wrap pg"><div class="lock"><div class="lki">${ic('lock')}</div><span class="soonb">${ic('lock')}Em breve</span><h1 style="margin-top:14px">${t}</h1><p>${d}</p><div class="chips">${items.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn pri" href="#arquivos">Explorar arquivos</a><a class="btn" href="#drive">Meu Drive</a></div></div></div>`}
function renderAgentes(){lockPage('agentes','Agentes de IA','Estamos preparando agentes que escrevem legendas, organizam briefings, criam prompts e paletas e, depois, flyers em PSD com camadas. Cada plano já inclui créditos de IA para quando eles chegarem.',AGENTS.map(a=>a.n))}

/* ===== SITES ===== */
function siteThumb(s){const p=PAL[s.pal];return `<div class="sp" style="background:linear-gradient(160deg,${p[0]},color-mix(in srgb,${p[0]} 60%,#000));color:${p[2]}"><div class="nv"><b>${esc(s.nv)}</b><span>início · sobre · contato</span></div><div class="bd2"><div><b>${esc(s.b)}</b><i></i><i style="width:40%"></i></div><div class="pic" style="background:radial-gradient(circle at 60% 35%,${p[3]},${p[1]} 60%)"></div></div><div class="rw"><i></i><i></i><i></i><i></i></div></div>`}
function renderSites(){lockPage('sites','Modelos de sites','Portfólio, site de igreja, landing page de evento, link na bio, cardápio digital e página de vendas, prontos para editar e entregar ao cliente.',SITES.map(s=>s.n))}

/* ===== DRIVE ===== */
function pubState(f){if(!f.file_id)return ['Privado',''];const c=FILES.find(x=>x.id===f.file_id);return c?.status==='publicado'?['Publicado no site',' an']:['Em análise',' rv']}
function driveRow(f){const [st,cl]=pubState(f);return `<div class="fr2"><div class="tn" ${f.th?`style="background-image:url('${esc(f.th)}')"`:''}>${f.th?'':esc(f.ext||'')}</div><div><b>${esc(f.name)}</b><small>${fsz(f.size_bytes)} · ${new Date(f.created_at).toLocaleDateString('pt-BR')}<span class="stt${cl}">${st}</span></small></div><div class="ac"><button class="btn sm" data-edt="${f.id}">${ic('edit')}Editar</button><button class="btn sm" data-get="${f.id}" aria-label="Baixar ${esc(f.name)}">${ic('dl')}</button>${f.file_id?'':`<button class="btn sm" data-pub="${f.id}">${ic('users')}Publicar</button>`}<button class="btn sm gh" data-del="${f.id}" aria-label="Excluir ${esc(f.name)}">${ic('trash')}</button></div></div>`}
let ECV=null;
function editForm(id){const f=S.drive.find(x=>x.id===id);if(!f)return;ECV=null;const c=f.file_id?FILES.find(x=>x.id===f.file_id):null,base=f.name.replace(/\.[^.]+$/,''),sel=(arr,cur)=>arr.map(x=>`<option${x===cur?' selected':''}>${esc(x)}</option>`).join('');
modal(`<h2 style="font-size:24px;padding-right:40px">Editar arquivo</h2><form id="edtf" data-id="${f.id}"><div class="pcv"><label class="tn" id="ecvp" for="ecv" ${f.th?`style="background-image:url('${esc(f.th)}')"`:''}>${f.th?'':esc(f.ext||'?')}</label><div><b>Foto de capa</b><span class="mu">${f.file_id?'Também muda a capa no site.':'Aparece no seu Drive e na comunidade, se publicar.'}</span><label class="btn sm" for="ecv">${ic('img')}${f.th?'Trocar capa':'Escolher foto'}</label><input type="file" id="ecv" accept="image/png,image/jpeg,image/webp" hidden></div></div>
<div class="fl"><label for="en">Nome do arquivo</label><input class="in" id="en" maxlength="140" value="${esc(base)}"><small class="mu">A extensão .${esc((f.ext||'').toLowerCase())} é mantida.</small></div>
${c?`<div class="fl"><label for="et">Título no site</label><input class="in" id="et" maxlength="140" value="${esc(c.t)}"></div><div class="fx2"><div class="fl"><label for="ec">Categoria</label><select class="in" id="ec">${sel(CATS.map(x=>x[0]),c.cat)}</select></div><div class="fl"><label for="ef">Formato</label><select class="in" id="ef">${sel(FMTS,c.fmt)}</select></div></div><div class="fl"><label for="el">Licença</label><select class="in" id="el"><option value="0"${c.pro?'':' selected'}>Grátis para todos</option><option value="1"${c.pro?' selected':''}>Só para assinantes Premium</option></select></div>`:''}
<div class="err" id="eerr" role="alert"></div><button class="btn go w100" id="esv">Salvar alterações</button></form>`,1)}
async function doEdit(id){const f=S.drive.find(x=>x.id===id);if(!f)return;const er=$('#eerr'),bt=$('#esv');er.textContent='';
 const nm=$('#en').value.trim().replace(/[\\/]+/g,'-');if(nm.length<1){er.textContent='Dê um nome ao arquivo.';return}
 const ext=f.ext?'.'+f.ext.toLowerCase():'',name=(nm.toLowerCase().endsWith(ext)?nm:nm+ext).slice(0,160);
 bt.disabled=true;bt.textContent='Salvando…';const fail=m=>{er.textContent=m;bt.disabled=false;bt.textContent='Salvar alterações'};
 let tp=null;if(ECV){tp=`${U().id}/${uid()}.jpg`;const {error}=await sb.storage.from('previas').upload(tp,ECV,{contentType:'image/jpeg'});if(error)return fail('Não foi possível enviar a foto de capa. Tente de novo.')}
 const up={name};if(tp)up.thumb_path=tp;
 const {error:e1}=await sb.from('drive_items').update(up).eq('id',f.id);if(e1)return fail('Não foi possível salvar agora. Tente de novo.');
 if(f.file_id&&$('#et')){const {error:e2}=await sb.rpc('edit_my_file',{p_id:f.file_id,p_title:$('#et').value.trim(),p_category:$('#ec').value,p_format:$('#ef').value,p_premium:$('#el').value==='1',p_preview:tp||''});if(e2)return fail('O Drive foi salvo, mas não deu para atualizar o site. Tente de novo.')}
 const old=f.thumb_path;f.name=name;if(tp){f.thumb_path=tp;f.th=pubUrl(tp);if(old)sb.storage.from('previas').remove([old])}
 ECV=null;close();await loadCatalog();renderDrive();toast('Arquivo atualizado')}
let DT='up';
function renderDrive(){const v=$('[data-view=drive]'),u=U();
if(!u){v.innerHTML=`<div class="wrap pg"><div class="gate">${ic('lock')}<h2>Meu Drive</h2><p>Entre ou crie sua conta grátis para guardar arquivos, enviar PSDs para a comunidade e ver seus downloads.</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px"><a class="btn go" href="#cadastrar">Criar conta grátis</a><a class="btn" href="#entrar">Entrar</a></div></div></div>`;return}
const us=S.usage||{drive_used:0,drive_bytes:1073741824,daily_downloads:1,ai_credits:20,max_file_bytes:104857600},p=planOf(u.plan),used=us.drive_used,cap=us.drive_bytes,maxf=upMax(us);
const list=DT==='up'?S.drive:DT==='dl'?S.got.map(id=>FILES.find(f=>f.id===id)).filter(Boolean):S.favs.map(id=>FILES.find(f=>f.id===id)).filter(Boolean);
v.innerHTML=`<div class="wrap pg"><div class="ph"><div><h1>Meu Drive</h1><p>Olá, ${esc(u.name.split(' ')[0])}. Guarde seus arquivos e publique os melhores na comunidade.</p></div><span class="pbadge${u.plan==='gratis'?'':' pro'}">${esc(p.n)}</span></div>
<div class="qt"><div class="qc"><span>Espaço usado</span><b>${fsz(used)} <small class="mu" style="font-size:15px">de ${fsz(cap)}</small></b><div class="bar"><i style="width:${Math.min(100,used/cap*100).toFixed(1)}%"></i></div></div><div class="qc"><span>Downloads hoje</span><b>${dlUsed()} <small class="mu" style="font-size:15px">de ${us.daily_downloads}</small></b><div class="bar"><i style="width:${Math.min(100,dlUsed()/us.daily_downloads*100)}%"></i></div></div><div class="qc"><span>Créditos de IA</span><b>${nf(u.credits)} <small class="mu" style="font-size:15px">de ${nf(us.ai_credits)}</small></b><div class="bar"><i style="width:${Math.min(100,u.credits/us.ai_credits*100)}%"></i></div></div></div>
<div class="dz" id="dz" style="display:flex;align-items:center;justify-content:space-between;gap:16px;text-align:left;flex-wrap:wrap;padding:22px 24px"><div><b style="margin:0 0 4px">Enviar novos arquivos</b><span class="mu">Arraste aqui ou abra a página de envio · ${U()?.is_admin?'sem limite de tamanho':'até '+fsz(maxf)+' por arquivo'}</span></div><a class="btn pri" href="#enviar">${ic('up')}Enviar arquivos</a></div>
<div class="tabs" role="tablist">${[['up','Meus uploads',S.drive.length],['dl','Baixados',S.got.length],['fav','Favoritos',S.favs.length]].map(t=>`<button role="tab" class="${DT===t[0]?'on':''}" data-dt="${t[0]}">${t[1]} (${t[2]})</button>`).join('')}</div>
${DT==='up'?`<div class="fl2">${list.length?list.map(driveRow).join(''):`<div class="empty">Nenhum arquivo ainda. Envie seu primeiro PSD acima.</div>`}</div>`
:list.length?`<div class="grid">${list.map(card).join('')}</div>`:`<div class="empty">${DT==='dl'?'Você ainda não baixou arquivos.':'Você ainda não salvou favoritos.'} <a class="lnk" href="#arquivos">Explorar arquivos</a></div>`}</div>`;
const dz=$('#dz');['dragenter','dragover'].forEach(x=>dz.addEventListener(x,e=>{e.preventDefault();dz.classList.add('hv')}));['dragleave','drop'].forEach(x=>dz.addEventListener(x,e=>{e.preventDefault();dz.classList.remove('hv')}));dz.addEventListener('drop',e=>addQueue(e.dataTransfer.files))}
async function shrink(blob,w=320){try{const b=await createImageBitmap(blob),h=Math.round(b.height*w/b.width),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(b,0,0,w,h);return await new Promise(r=>c.toBlob(r,'image/jpeg',.8))}catch(e){return null}}
async function psdThumb(file,w){try{const buf=await file.slice(0,Math.min(file.size,16e6)).arrayBuffer(),v=new DataView(buf);if(v.getUint32(0)!==0x38425053)return null;let o=26;o+=4+v.getUint32(o);const end=o+4+v.getUint32(o);o+=4;
while(o+12<end&&o+12<buf.byteLength){if(v.getUint32(o)!==0x3842494D)return null;const id=v.getUint16(o+4);o+=6;let nl=1+v.getUint8(o);if(nl%2)nl++;o+=nl;const sz=v.getUint32(o);o+=4;if(id===1036)return await shrink(new Blob([buf.slice(o+28,o+sz)],{type:'image/jpeg'}),w);o+=sz+(sz%2)}}catch(e){}return null}
async function makeThumb(f,w){const ext=(f.name.split('.').pop()||'').toUpperCase();if(/^image\/(png|jpe?g|webp|gif)$/.test(f.type))return shrink(f,w);if(ext==='PSD')return psdThumb(f,w);return null}
async function getDrive(id){const f=S.drive.find(x=>x.id===id);if(!f)return;if(f.storage==='b2'){try{location.href=await fileLink('drive',f.storage_path,f.name)}catch(e){toast('Não foi possível gerar o link.')}return}const {data,error}=await sb.storage.from('drive').createSignedUrl(f.storage_path,300,{download:f.name});if(error){toast('Não foi possível gerar o link.');return}location.href=data.signedUrl}
let PCV=null;
function pubForm(id){const f=S.drive.find(x=>x.id===id);if(!f)return;PCV=null;const fmt=FMT_EXT[(f.ext||'').toUpperCase()]||'PSD';
modal(`<h2 style="font-size:24px;padding-right:40px">Publicar na comunidade</h2><p class="mu" style="font-size:15px">${esc(f.name)}</p><form id="pubf" data-id="${f.id}"><div class="pcv"><label class="tn" id="pcvp" for="pcv" ${f.th?`style="background-image:url('${esc(f.th)}')"`:''}>${f.th?'':esc(f.ext||'?')}</label><div><b>Foto de capa</b><span class="mu">É a imagem que aparece na comunidade. JPG, PNG ou WebP.</span><label class="btn sm" for="pcv">${ic('img')}${f.th?'Trocar capa':'Escolher foto'}</label><input type="file" id="pcv" accept="image/png,image/jpeg,image/webp" hidden></div></div><div class="fl"><label for="pt">Título</label><input class="in" id="pt" maxlength="140" value="${esc(f.name.replace(/\.[^.]+$/,'').replace(/[-_]+/g,' '))}"></div><div class="fl"><label for="pc">Categoria</label><select class="in" id="pc">${CATS.map(c=>`<option${c[0]===guessName(f.name)?' selected':''}>${esc(c[0])}</option>`).join('')}</select></div><div class="fl"><label for="pf">Formato</label><select class="in" id="pf">${['PSD','PNG','Vetor','Mockup','Fonte','Vídeo'].map(x=>`<option${x===fmt?' selected':''}>${x}</option>`).join('')}</select></div><div class="fl"><label for="pl">Licença</label><select class="in" id="pl"><option value="0">Grátis para todos</option><option value="1">Só para assinantes Premium</option></select></div><label class="chk"><input type="checkbox" id="pa">Confirmo que o arquivo é meu e que tenho direito de publicá-lo</label><div class="err" id="perr" role="alert"></div><button class="btn go w100">Enviar para revisão</button></form>`,1)}
async function doPublish(id){const it=S.drive.find(x=>x.id===id);if(!it)return;if(!U().is_admin&&U().can_publish===false){$('#perr').textContent='Sua conta está sem permissão para publicar na comunidade. Fale com a equipe.';return}if(!$('#pa').checked){$('#perr').textContent='Confirme que o arquivo é seu para publicar.';return}
 const title=$('#pt').value.trim();if(title.length<2){$('#perr').textContent='Dê um título ao arquivo.';return}
 if(PCV){const tp=`${U().id}/${uid()}.jpg`;const {error:ue}=await sb.storage.from('previas').upload(tp,PCV,{contentType:'image/jpeg'});if(ue){$('#perr').textContent='Não foi possível enviar a foto de capa. Tente de novo.';return}
  const old=it.thumb_path;await sb.from('drive_items').update({thumb_path:tp}).eq('id',it.id);it.thumb_path=tp;it.th=pubUrl(tp);if(old)sb.storage.from('previas').remove([old]);PCV=null}
 const adm=!!U().is_admin,{data:fr,error}=await sb.from('files').insert({title,category:$('#pc').value,format:$('#pf').value,is_premium:$('#pl').value==='1',source:adm?'equipe':'comunidade',author_id:U().id,status:adm?'publicado':'em_analise',bucket:'drive',storage_path:it.storage_path,preview_path:it.thumb_path,size_bytes:it.size_bytes,storage:it.storage||'supabase'}).select('id').single();
 if(error){$('#perr').textContent='Não foi possível enviar agora. Tente de novo.';return}
 await sb.from('drive_items').update({file_id:fr.id}).eq('id',it.id);it.file_id=fr.id;close();await loadCatalog();renderDrive();toast(adm?'Publicado no site':'Enviado para revisão da equipe')}
function confirmDel(id){const f=S.drive.find(x=>x.id===id);if(!f)return;modal(`<h2 style="font-size:22px;padding-right:40px">Excluir arquivo?</h2><p class="mu">${esc(f.name)} será apagado do seu Drive${f.file_id?' e removido da comunidade':''}. Não dá para desfazer.</p><div style="display:flex;gap:10px;margin-top:16px"><button class="btn" data-close>Cancelar</button><button class="btn" style="background:var(--rd);border:0;color:#fff" data-dodel="${f.id}">Excluir</button></div>`,1)}
async function doDelete(id){const f=S.drive.find(x=>x.id===id);if(!f)return;
 if(f.file_id)await sb.from('files').delete().eq('id',f.file_id);
 if(f.storage==='b2'){try{await fapi('/delete',{bucket:'drive',path:f.storage_path})}catch(e){toast('Não foi possível excluir agora.');return}}
 else{const {error}=await sb.storage.from('drive').remove([f.storage_path]);if(error){toast('Não foi possível excluir agora.');return}}
 if(f.thumb_path)await sb.storage.from('previas').remove([f.thumb_path]);
 await sb.from('drive_items').delete().eq('id',id);
 S.drive=S.drive.filter(x=>x.id!==id);if(S.usage)S.usage.drive_used=Math.max(0,S.usage.drive_used-f.size_bytes);close();if(f.file_id)await loadCatalog();renderDrive();toast('Arquivo excluído')}

/* ===== ENVIAR ===== */
const Q=[];let upBusy=false;
const FMTS=['PSD','PNG','Vetor','Mockup','Fonte','Vídeo'];
const usageOr=()=>S.usage||{drive_used:0,drive_bytes:1073741824,daily_downloads:1,ai_credits:20,max_file_bytes:104857600};
function addQueue(fs){for(const f of fs){const ext=(f.name.split('.').pop()||'').toUpperCase().slice(0,5);
 const q={id:uid(),file:f,ext,title:f.name.replace(/\.[^.]+$/,'').replace(/[-_]+/g,' ').trim().slice(0,140),cat:CATS[0][0],fmt:FMT_EXT[ext]||'PSD',pro:false,pub:true,st:'pronto',pct:0,msg:''};
 Q.push(q);makeThumb(f,720).then(b=>{if(!b||q.custom)return;q.thumb=b;q.turl=URL.createObjectURL(b);qCover(q)});
 autoDetect(f).then(d=>{if(q.st!=='pronto')return;if(d.cat&&!q.catTouched){q.cat=d.cat;q.auto=true;const e=document.querySelector(`[data-qf="cat"][data-q="${q.id}"]`);if(e)e.value=d.cat}
  if(d.fmt&&!q.fmtTouched){q.fmt=d.fmt;const e=document.querySelector(`[data-qf="fmt"][data-q="${q.id}"]`);if(e)e.value=d.fmt}
  if(d.cover&&!q.thumb){q.thumb=d.cover;q.turl=URL.createObjectURL(d.cover)}qCover(q)})}
 if(location.hash==='#enviar')renderEnviar();else location.hash='enviar'}
function qItem(q,maxf){const big=q.file.size>maxf,dis=q.st!=='pronto'?'disabled':'',sel=(arr,cur)=>arr.map(x=>`<option${x===cur?' selected':''}>${esc(x)}</option>`).join('');
return `<div class="qi${q.pub?' pb':''}${q.st==='ok'?' ok':(q.st==='erro'||big)?' er':''}" data-qi="${q.id}"><div class="qcv"><label class="tn${q.st==='pronto'?' pk':''}" data-qt="${q.id}" ${q.st==='pronto'?`for="qcv-${q.id}" title="Escolher foto de capa"`:''} ${q.turl?`style="background-image:url('${q.turl}')"`:''}>${q.turl?'':`<span>${esc(q.ext||'?')}</span>`}</label>${q.st==='pronto'?`<label class="btn sm gh w100" for="qcv-${q.id}" data-qcl="${q.id}">${ic('img')}${q.turl?'Trocar capa':'Foto de capa'}</label><input type="file" id="qcv-${q.id}" data-qcv="${q.id}" accept="image/png,image/jpeg,image/webp" hidden>`:''}</div><div>
<div class="top"><div class="nm">${esc(q.file.name)}<small>${fsz(q.file.size)} · ${esc(q.ext||'arquivo')}</small></div>${q.st==='pronto'?`<button class="btn sm gh" data-qx="${q.id}" aria-label="Tirar ${esc(q.file.name)} da lista">${ic('x')}</button>`:''}</div>
<label class="tg2"><input type="checkbox" class="sw" data-qf="pub" data-q="${q.id}" ${q.pub?'checked':''} ${dis}>${U()?.is_admin?'Publicar no site (direto, sem análise)':'Publicar na comunidade (a equipe revisa antes)'}</label>
<div class="fx" style="margin-top:12px"><input class="in t" data-qf="title" data-q="${q.id}" maxlength="140" value="${esc(q.title)}" aria-label="Título" placeholder="Título do arquivo" ${dis}><select class="in" data-qf="cat" data-q="${q.id}" aria-label="Categoria" ${dis}>${sel(CATS.map(c=>c[0]),q.cat)}</select><select class="in" data-qf="fmt" data-q="${q.id}" aria-label="Formato" ${dis}>${sel(FMTS,q.fmt)}</select><select class="in" data-qf="pro" data-q="${q.id}" aria-label="Licença" ${dis}><option value="0"${q.pro?'':' selected'}>Grátis</option><option value="1"${q.pro?' selected':''}>Premium</option></select></div>
<div class="pg2"><i data-qp="${q.id}" style="width:${(q.pct*100).toFixed(1)}%"></i></div><div class="qs" data-qs="${q.id}">${big?`Maior que ${fsz(maxf)}, o limite por arquivo`:esc(q.msg||qHint(q))}</div></div></div>`}
const qHint=q=>q.pub&&!q.thumb?'Sem foto de capa · adicione uma para o arquivo aparecer bem na comunidade':q.auto?`Categoria reconhecida: ${q.cat} · confira e envie`:'Pronto para enviar · vai para o seu Drive';
function qCover(q){const t=document.querySelector(`[data-qt="${q.id}"]`);if(t){t.style.backgroundImage=q.turl?`url('${q.turl}')`:'';t.innerHTML=q.turl?'':`<span>${esc(q.ext||'?')}</span>`}
 const l=document.querySelector(`[data-qcl="${q.id}"]`);if(l)l.innerHTML=ic('img')+(q.turl?'Trocar capa':'Foto de capa');
 const s=document.querySelector(`[data-qs="${q.id}"]`);if(s&&q.st==='pronto'&&!q.msg)s.textContent=qHint(q)}
function renderEnviar(){const v=$('[data-view=enviar]'),u=U();
if(u&&!u.is_admin&&u.can_upload===false){v.innerHTML=`<div class="wrap pg"><div class="gate">${ic('lock')}<h2>Envio de arquivos bloqueado</h2><p>A equipe do PSD Brasil bloqueou o envio de arquivos nesta conta. Seus arquivos já guardados continuam no seu Drive.${CFG.contato?` Para entender ou pedir a liberação, escreva para <a class="lnk" href="mailto:${esc(CFG.contato)}">${esc(CFG.contato)}</a>.`:''}</p><a class="btn" href="#drive" style="margin-top:12px">${ic('folder')}Meu Drive</a></div></div>`;return}
if(!u){v.innerHTML=`<div class="wrap pg"><div class="gate">${ic('up')}<h2>Enviar arquivos</h2><p>Entre ou crie sua conta grátis para enviar PSDs, guardar no seu Drive e publicar na comunidade.</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px"><a class="btn go" href="#cadastrar">Criar conta grátis</a><a class="btn" href="#entrar">Entrar</a></div></div></div>`;return}
const us=usageOr(),maxf=upMax(us),free=Math.max(0,us.drive_bytes-us.drive_used),pend=Q.filter(q=>q.st==='pronto'&&q.file.size<=maxf);
v.innerHTML=`<div class="wrap pg"><div class="ph"><div><h1>Enviar arquivos</h1><p>Tudo vai para o seu Drive. Ligue "Publicar na comunidade" nos arquivos que outros designers podem baixar.</p></div><a class="btn" href="#drive">${ic('folder')}Meu Drive</a></div>
<div class="up-g"><div><label class="dz big" id="dz2" for="fin2">${ic('up')}<b>Arraste seus arquivos aqui</b><span class="mu">ou clique para escolher do computador · ${U()?.is_admin?'sem limite de tamanho':'até '+fsz(maxf)+' por arquivo'}</span><div class="fmts">${['PSD','PSB','ZIP','PNG','JPG','AI','SVG','TTF','OTF','MP4','AEP'].map(x=>`<span class="tag fmt">${x}</span>`).join('')}</div><input type="file" id="fin2" multiple hidden></label>
<div class="ql" id="ql">${Q.map(q=>qItem(q,maxf)).join('')}</div>
${Q.length?`<div style="display:flex;gap:10px;justify-content:flex-end;margin-top:16px;flex-wrap:wrap"><button class="btn gh" id="qclr" ${upBusy?'disabled':''}>Limpar lista</button><button class="btn pri" id="qgo" ${upBusy||!pend.length?'disabled':''}>${ic('up')}${upBusy?'Enviando…':pend.length?`Enviar ${pend.length} arquivo${pend.length===1?'':'s'}`:'Nada para enviar'}</button></div>`:''}</div>
<aside class="side2"><div class="qc"><span>Espaço livre no Drive</span><b>${fsz(free)}</b><div class="bar"><i style="width:${Math.min(100,us.drive_used/us.drive_bytes*100).toFixed(1)}%"></i></div><div class="hint">${fsz(us.drive_used)} de ${fsz(us.drive_bytes)} usados · ${esc(planOf(u.plan).n)}</div></div>
<div class="qc"><span>Limite por arquivo</span><b>${U()?.is_admin?'Sem limite':fsz(maxf)}</b>${U()?.is_admin?'<div class="hint">Conta da equipe · até 5 GB por envio</div>':''}</div>
<div class="qc"><span>Antes de publicar</span><ul class="tips"><li>${ic('check')}Publique só arquivos seus ou que você tem direito de distribuir</li><li>${ic('check')}Imagens e PSDs com miniatura ganham capa automática. Para ZIP, AI, fontes e vídeos, escolha uma foto de capa</li><li>${ic('check')}Títulos claros ajudam quem busca</li></ul></div></aside></div></div>`;
const dz=$('#dz2');['dragenter','dragover'].forEach(x=>dz.addEventListener(x,e=>{e.preventDefault();dz.classList.add('hv')}));['dragleave','drop'].forEach(x=>dz.addEventListener(x,e=>{e.preventDefault();dz.classList.remove('hv')}));dz.addEventListener('drop',e=>{if(!upBusy)addQueue(e.dataTransfer.files)})}
function setQ(q,st,msg){q.st=st;q.msg=msg;const el=document.querySelector(`[data-qi="${q.id}"]`);if(!el)return;el.classList.toggle('ok',st==='ok');el.classList.toggle('er',st==='erro');const s=el.querySelector('.qs');if(s)s.textContent=msg}
/* arquivos grandes: Backblaze B2 pelo Worker do Cloudflare (ou Supabase, se o Worker não estiver configurado) */
const FAPI=(CFG.filesApi||'').replace(/\/$/,'');
async function fapi(route,body){const {data:{session}}=await sb.auth.getSession();if(!session)throw new Error('login_required');
 const r=await fetch(FAPI+route,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token},body:JSON.stringify(body)});
 const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||('http '+r.status));return j}
function xhrPut(url,file,onp,hdr={}){return new Promise((res,rej)=>{const x=new XMLHttpRequest();x.open('PUT',url);for(const k in hdr)x.setRequestHeader(k,hdr[k]);
 x.upload.onprogress=e=>{if(e.lengthComputable)onp(e.loaded/e.total)};x.onload=()=>x.status<300?res():rej(new Error(x.status+' '+x.responseText));x.onerror=()=>rej(new Error('rede'));x.send(file)})}
/* devolve onde o arquivo ficou guardado: 'b2' ou 'supabase' */
async function xhrUpload(bucket,path,file,onp){
 if(FAPI){const {url}=await fapi('/upload',{bucket,path,size:file.size});await xhrPut(url,file,onp);return 'b2'}
 const {data:{session}}=await sb.auth.getSession();if(!session)throw new Error('login');
 await new Promise((res,rej)=>{const x=new XMLHttpRequest();x.open('POST',`${CFG.supabaseUrl}/storage/v1/object/${bucket}/${path.split('/').map(encodeURIComponent).join('/')}`);
 x.setRequestHeader('Authorization','Bearer '+session.access_token);x.setRequestHeader('apikey',CFG.supabaseAnonKey);x.setRequestHeader('x-upsert','false');x.setRequestHeader('Content-Type',file.type||'application/octet-stream');
 x.upload.onprogress=e=>{if(e.lengthComputable)onp(e.loaded/e.total)};x.onload=()=>x.status<300?res():rej(new Error(x.status+' '+x.responseText));x.onerror=()=>rej(new Error('rede'));x.send(file)});return 'supabase'}
const upErr=e=>{const m=String(e?.message||'');return /blocked_upload/.test(m)?'Sua conta está sem permissão para enviar arquivos. Fale com a equipe.':/too_large/.test(m)?'Maior do que o limite do seu plano':/no_space/.test(m)?'Sem espaço no Drive do seu plano':/admin_only|forbidden/.test(m)?'Sem permissão para enviar este arquivo':/login/.test(m)?'Entre de novo na sua conta':/413|size|exceed|too large/i.test(m)?'Acima do limite que o servidor aceita hoje':'Falha no envio. Tente de novo.'};
async function fileLink(bucket,path,name){const {url}=await fapi('/ticket',{bucket,path,name});return url}
async function runQueue(){const u=U(),us=S.usage;if(!u||!us||upBusy)return;const maxf=upMax(us);upBusy=true;renderEnviar();let ok=0;
for(const q of Q){if(q.st!=='pronto'||q.file.size>maxf)continue;
 if(q.pub&&q.title.trim().length<2){setQ(q,'erro','Dê um título para publicar na comunidade');q.st='pronto';continue}
 if(!u.is_admin&&us.drive_used+q.file.size>us.drive_bytes){setQ(q,'erro','Sem espaço no Drive do seu plano');continue}
 setQ(q,'enviando','Enviando… 0%');const path=`${u.id}/${uid()}-${safeName(q.file.name)}`;
 let st;try{st=await xhrUpload('drive',path,q.file,p=>{q.pct=p;const b=document.querySelector(`[data-qp="${q.id}"]`);if(b)b.style.width=(p*100).toFixed(1)+'%';const s=document.querySelector(`[data-qs="${q.id}"]`);if(s)s.textContent=`Enviando… ${Math.round(p*100)}%`})}
 catch(e){setQ(q,'erro',upErr(e));continue}
 let thumb=null;if(q.thumb){thumb=`${u.id}/${uid()}.jpg`;const {error}=await sb.storage.from('previas').upload(thumb,q.thumb,{contentType:'image/jpeg'});if(error)thumb=null}
 const {data:row,error:e2}=await sb.from('drive_items').insert({name:q.file.name,size_bytes:q.file.size,ext:q.ext,storage_path:path,thumb_path:thumb,storage:st}).select().single();
 if(e2){setQ(q,'erro','Enviado, mas não registrado. Tente de novo.');continue}
 let msg='Salvo no seu Drive';
 if(q.pub&&!u.is_admin&&u.can_publish===false){msg='Salvo no seu Drive · sua conta está sem permissão para publicar na comunidade'}
 else if(q.pub){const adm=!!u.is_admin,{data:fr,error:e3}=await sb.from('files').insert({title:q.title.trim(),category:q.cat,format:q.fmt,is_premium:q.pro,source:adm?'equipe':'comunidade',author_id:u.id,status:adm?'publicado':'em_analise',bucket:'drive',storage_path:path,preview_path:thumb,size_bytes:q.file.size,storage:st}).select('id').single();
  if(!e3){await sb.from('drive_items').update({file_id:fr.id}).eq('id',row.id);row.file_id=fr.id;msg=adm?'Salvo no seu Drive · publicado no site':'Salvo no seu Drive · aparece no site depois da revisão (você já vê com o selo "Em análise")'}else msg='Salvo no seu Drive · não deu para publicar agora'}
 S.drive.unshift({...row,th:pubUrl(thumb)});us.drive_used+=q.file.size;q.pct=1;setQ(q,'ok',msg);ok++}
upBusy=false;if(ok)await loadCatalog();renderEnviar();if(ok)toast(`${ok} arquivo${ok>1?'s':''} enviado${ok>1?'s':''}`)}

/* ===== CONTA ===== */
const lkBase=b=>v=>{v=v.trim();if(/^https?:\/\//i.test(v))return v.replace(/^http:/i,'https:');if(/^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(v))return 'https://'+v;return b?b+v.replace(/^@/,''):''};
const sv=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const LINKS=[
{k:'instagram',n:'Instagram',ph:'@seuperfil',ic:sv('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>'),u:lkBase('https://instagram.com/')},
{k:'facebook',n:'Facebook',ph:'facebook.com/seuperfil',ic:sv('<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>'),u:lkBase('https://facebook.com/')},
{k:'whatsapp',n:'WhatsApp',ph:'(41) 99999-9999',ic:sv('<path d="M4 20l1.4-4.2A8 8 0 1 1 8.3 19z"/><path d="M9 9.5c.5 2 2 3.5 4 4l1.2-1.2 2 1-.4 1.5c-3.5 0-7-3.5-7-7l1.5-.4 1 2z"/>'),u:v=>{const d=v.replace(/\D/g,'');return d.length>=10?'https://wa.me/'+(d.length<=11?'55'+d:d):''}},
{k:'behance',n:'Behance',ph:'behance.net/seuperfil',ic:sv('<path d="M3 6h5a3 3 0 0 1 0 6H3zm0 6h6a3 3 0 0 1 0 6H3zM15 7h5M14 14h7a3.5 3.5 0 0 0-7 0 3.5 3.5 0 0 0 6.5 1.8"/>'),u:lkBase('https://behance.net/')},
{k:'pinterest',n:'Pinterest',ph:'pinterest.com/seuperfil',ic:sv('<circle cx="12" cy="12" r="9"/><path d="M11 8h2a2.5 2.5 0 0 1 0 5h-2l-1.5 7M11 8l-1 5"/>'),u:lkBase('https://pinterest.com/')},
{k:'tiktok',n:'TikTok',ph:'@seuperfil',ic:sv('<path d="M14 4v10a3.5 3.5 0 1 1-3.5-3.5M14 4c.6 2.6 2.4 4 5 4"/>'),u:lkBase('https://tiktok.com/@')},
{k:'youtube',n:'YouTube',ph:'youtube.com/@seucanal',ic:sv('<rect x="3" y="6" width="18" height="12" rx="4"/><path d="m10 9.5 4.5 2.5-4.5 2.5z" fill="currentColor"/>'),u:lkBase('https://youtube.com/@')},
{k:'site',n:'Site ou portfólio',ph:'seusite.com.br',ic:sv('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'),u:lkBase('')}];
function linksHTML(l){return LINKS.map(k=>{const raw=(l||{})[k.k];if(!raw)return '';const url=k.u(String(raw));return /^https:\/\/[^\s"'<>]+$/.test(url)?`<a href="${esc(url)}" target="_blank" rel="noopener nofollow">${k.ic}${k.n}</a>`:''}).join('')}
function pfHeader(p){const au=p.avatar_url??pubPerfil(p.avatar_path),bu=p.banner_url??pubPerfil(p.banner_path),av=au?` style="background-image:url('${esc(au)}');color:transparent"`:'',bn=bu?` style="background-image:url('${esc(bu)}')"`:'';
return `<div class="pf-ban${bu?'':' vz'}"${bn}></div><div class="pf-top"><div class="pf-av"${av}>${initial(p.name)}</div><div class="pf-nm"><h1>${esc(p.name||'Seu nome')}</h1>${p.handle?`<div class="h">@${esc(p.handle)}</div>`:''}</div></div>
<div class="pf-meta" style="margin-top:14px">${p.role?`<span>${esc(p.role)}</span>`:''}${p.location?`<span>${esc(p.location)}</span>`:''}</div>${p.bio?`<p class="pf-bio">${esc(p.bio)}</p>`:''}<div class="pf-links">${linksHTML(p.links)}</div>`}
let CT='perfil',PF=null;
function renderConta(){const v=$('[data-view=conta]'),u=U();if(!u){location.hash='entrar';return}const p=planOf(u.plan),us=usageOr();
v.innerHTML=`<div class="wrap pg"><div class="ph"><div><h1>Minha conta</h1><p>${esc(u.email)}</p></div><div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn" href="#@${esc(u.handle||u.id)}">${ic('user')}Ver meu perfil público</a><button class="btn gh" id="logout">Sair</button></div></div>
<div class="tabs" role="tablist">${[['perfil','Perfil'],['plano','Plano e uso'],['seguranca','Segurança']].map(t=>`<button role="tab" class="${CT===t[0]?'on':''}" data-ct="${t[0]}">${t[1]}</button>`).join('')}<a class="tabl" href="#config">${ic('gear')}Configurações</a></div><div id="ctc"></div></div>`;
const c=$('#ctc');
if(CT==='plano'){contaPlano(c);return}
if(CT==='seguranca'){c.innerHTML=`<form class="wsp" id="fpass" novalidate style="max-width:520px"><h3>Trocar senha</h3><div class="fl" style="margin-top:12px"><label for="np2">Nova senha</label><input class="in" id="np2" type="password" autocomplete="new-password" placeholder="Mínimo de 8 caracteres"></div><div class="err" id="pserr" role="alert"></div><button class="btn pri">Salvar nova senha</button></form>`;return}
PF=PF||{name:u.name||'',handle:u.handle||'',role:u.role||'',bio:u.bio||'',location:u.location||'',avatar_path:u.avatar_path||null,banner_path:u.banner_path||null,orig_avatar:u.avatar_path||null,orig_banner:u.banner_path||null,av:{},bn:{},links:{...(u.links||{})}};
c.innerHTML=`<div class="ac-g"><form class="wsp" id="fprof" novalidate>
<div class="ban-wrap"><label class="ban-ed" for="fban" id="banEd"></label><div class="phb" id="banB"></div></div><input type="file" id="fban" accept="image/png,image/jpeg,image/webp" hidden>
<div class="av-row"><label class="av-ed" for="fav" id="avEd"></label><input type="file" id="fav" accept="image/png,image/jpeg,image/webp" hidden><div style="margin-top:44px"><div class="phb" id="avB"></div><div class="hint">JPG, PNG ou WebP. Você enquadra antes de salvar.</div></div></div>
<div class="lnk-g"><div class="fl"><label for="pn">Nome</label><input class="in" id="pn" maxlength="80"></div><div class="fl"><label for="ph2">Seu @ na comunidade</label><input class="in" id="ph2" maxlength="30" placeholder="ex.: ana.criativa"></div><div class="fl"><label for="prl">O que você faz</label><input class="in" id="prl" maxlength="60" placeholder="Designer gráfico, motion designer…"></div><div class="fl"><label for="ploc">Cidade</label><input class="in" id="ploc" maxlength="80" placeholder="Ex.: Curitiba, PR"></div></div>
<div class="fl"><label for="pbio">Bio</label><textarea class="in" id="pbio" maxlength="400" placeholder="Conte o que você cria, para quem e como trabalhar com você."></textarea><div class="hint"><span id="bioc">0</span>/400</div></div>
<h3 style="font-size:18px;margin:20px 0 10px">Links de contato</h3><div class="lnk-g">${LINKS.map(l=>`<label class="lnk-f">${l.ic}<input data-lk="${l.k}" maxlength="200" placeholder="${l.n}: ${l.ph}" aria-label="${l.n}"></label>`).join('')}</div>
<div class="err" id="prerr" role="alert" style="margin-top:12px"></div><button class="btn pri" id="psave">Salvar perfil</button></form>
<div class="prev"><div class="mu" style="font-size:13px;margin-bottom:8px">Prévia do seu perfil público</div><div id="pfprev"></div></div></div>`;
$('#pn').value=PF.name;$('#ph2').value=PF.handle;$('#prl').value=PF.role;$('#ploc').value=PF.location;$('#pbio').value=PF.bio;$('#bioc').textContent=PF.bio.length;
$$('[data-lk]').forEach(i=>i.value=PF.links[i.dataset.lk]||'');paintEditors();drawPrev()}
/* ===== CONTA → PLANO, USO E EQUIPE ===== */
const dBR=d=>new Date(d).toLocaleDateString('pt-BR',{day:'2-digit',month:'long',year:'numeric'});
const ubar=(t,used,max,fmt,extra='')=>`<div class="qc"><span>${t}</span><b>${fmt(used)} <small class="mu" style="font-size:15px">de ${fmt(max)}</small></b><div class="bar"><i style="width:${max?Math.min(100,used/max*100).toFixed(1):0}%"></i></div>${extra}</div>`;
async function contaPlano(c){const u=U(),us=usageOr(),p=planOf(u.plan),paid=u.plan!=='gratis',memb=us.team_role==='membro',dono=us.team_role==='dono';
 const val=paid?(us.plan_until?`Válido até <b>${dBR(us.plan_until)}</b>`:'Sem data de vencimento'):'Plano gratuito, sem vencimento';
 const venc=us.plan_until&&(new Date(us.plan_until)-Date.now())<7*864e5;
 c.innerHTML=`<div class="pc-top"><div class="qc pc-cur"><span>${memb?'Plano da sua equipe':'Plano atual'}</span><b style="font-size:30px">${esc(p.n)}</b><p class="mu" style="margin:2px 0 0">${memb?`Você usa o plano da equipe de <b>${esc(us.team_owner_name||'')}</b>.`:val}</p>${venc&&!memb?`<div class="note ye">Seu plano vence em breve. Fale com a equipe para renovar e não voltar ao Grátis.</div>`:''}<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">${memb?`<button class="btn gh" data-tleave>Sair da equipe</button>`:`<a class="btn ${paid?'':'ye'}" href="#planos">${paid?'Mudar de plano':ic('crown')+'Seja Premium'}</a>`}</div></div>
 <div class="qc"><span>O que seu plano inclui</span><ul class="pinc">${p.f.map(feat).map(x=>`<li${x.soon?' class="soon"':''}>${ic('check')}<span>${esc(x.t)}${x.soon?' <em class="sn">em breve</em>':''}</span></li>`).join('')}</ul></div></div>
 <div class="qt" style="margin-top:14px">${ubar(dono||memb?'Downloads hoje (equipe)':'Downloads hoje',dlUsed(),us.daily_downloads,nf,'<small class="mu">Renova à meia-noite (Brasília)</small>')}${ubar(dono||memb?'Drive da equipe':'Drive',us.drive_used,us.drive_bytes,fsz,`<small class="mu">Até ${fsz(us.max_file_bytes)} por arquivo</small>`)}${ubar('Créditos de IA'+(dono||memb?' (equipe)':''),u.credits,us.ai_credits,nf,'<small class="mu">Renovam todo dia 1º · agentes em breve</small>')}</div>
 <div id="teamBox"></div>
 <div class="qc" style="margin-top:14px"><span>Membro desde</span><b style="font-size:18px">${esc(new Date(u.created_at).toLocaleDateString('pt-BR',{month:'long',year:'numeric'}))}</b></div>`;
 if(sb&&(dono||memb))teamBox()}
async function teamBox(){const el=$('#teamBox');if(!el)return;el.innerHTML='<div class="qc" style="margin-top:14px"><div class="empty">Carregando equipe…</div></div>';
 const {data:t,error}=await sb.rpc('team_info');if(!$('#teamBox'))return;if(error||!t){el.innerHTML='<div class="qc" style="margin-top:14px">Não foi possível carregar a equipe. Confira se a atualização 05 do banco foi aplicada.</div>';return}
 const n=t.members.length,full=n>=t.seats;
 el.innerHTML=`<div class="wsp" style="margin-top:14px"><div class="sh" style="margin:0 0 14px"><div><h3 style="font-size:22px">Equipe</h3><p class="mu" style="margin:4px 0 0">${n} de ${t.seats} pessoas · downloads, créditos e Drive são da equipe toda</p></div></div>
 <div class="tml">${t.members.map(m=>`<div class="tm"><div class="av" style="width:42px;height:42px">${initial(m.name)}</div><div><b>${esc(m.name||'Sem nome')}${m.owner?' <span class="tag fmt">Dono</span>':''}</b><small>${m.email?esc(m.email)+' · ':''}${nf(m.downloads_today)} download${m.downloads_today==1?'':'s'} hoje</small></div>${t.is_owner&&!m.owner?`<button class="btn sm gh" data-trm="${m.id}">Remover</button>`:''}</div>`).join('')}</div>
 ${t.is_owner?(full?'<p class="mu" style="margin:14px 0 0">A equipe está completa.</p>':`<form id="ftadd" class="tadd" novalidate><input class="in" id="tae" type="email" placeholder="E-mail da pessoa (ela precisa ter conta grátis)" aria-label="E-mail do novo membro"><button class="btn pri">Adicionar</button></form><div class="err" id="taerr" role="alert"></div>`):''}
 ${t.is_owner?`<div class="sh" style="margin:24px 0 10px"><div><h3 style="font-size:18px">Histórico dos últimos 30 dias</h3></div></div><div id="thist" class="mu">Carregando…</div>`:''}</div>`;
 if(t.is_owner)teamHist()}
async function teamHist(){const el=$('#thist');const {data:h,error}=await sb.rpc('team_history',{p_days:30});if(!el)return;if(error){el.textContent='Histórico indisponível.';return}
 const when=d=>new Date(d).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
 el.innerHTML=`<div class="th2"><div><h4>Quem baixou</h4>${h.downloads.length?h.downloads.slice(0,40).map(d=>`<div class="hr"><b>${esc(d.quem)}</b><span>${esc(d.arquivo)}</span><time>${when(d.quando)}</time></div>`).join(''):'<p class="mu">Nenhum download ainda.</p>'}</div><div><h4>Quem gastou créditos</h4>${h.creditos.length?h.creditos.slice(0,40).map(d=>`<div class="hr"><b>${esc(d.quem)}</b><span>${nf(d.creditos)} créditos</span><time>${when(d.quando)}</time></div>`).join(''):'<p class="mu">Nenhum crédito usado ainda.</p>'}</div></div>`}
const TERR={user_not_found:'Não achamos uma conta com esse e-mail. Peça para a pessoa criar a conta grátis primeiro.',already_in_team:'Essa pessoa já faz parte de uma equipe.',has_plan:'Essa pessoa tem um plano pago próprio. Ela precisa estar no Grátis para entrar na equipe.',team_full:'A equipe já está completa.',is_self:'Você já é o dono da equipe.',not_business:'Equipe só existe no Premium Business.',not_owner:'Só o dono da equipe pode fazer isso.'};
async function teamAdd(){const em=$('#tae').value.trim().toLowerCase(),er=$('#taerr');er.textContent='';if(!okMail(em))return er.textContent='Digite um e-mail válido.';
 const b=$('#ftadd button');b.disabled=true;b.textContent='Adicionando…';const {data,error}=await sb.rpc('team_add',{p_email:em});b.disabled=false;b.textContent='Adicionar';
 if(error){const k=Object.keys(TERR).find(k=>String(error.message).includes(k));er.textContent=TERR[k]||'Não foi possível adicionar agora.';return}
 toast(`${data.name||em} entrou na equipe`);teamBox()}
async function teamRemove(id,self){const {error}=await sb.rpc('team_remove',{p_uid:id});if(error){toast('Não foi possível concluir.');return}
 if(self){toast('Você saiu da equipe');await loadUser((await sb.auth.getSession()).data.session);renderActs();renderConta()}else{toast('Pessoa removida da equipe');teamBox()}}
const PK={avatar:'av',banner:'bn'};
const imgURL=k=>PF[PK[k]].url||(PF[k+'_path']?pubPerfil(PF[k+'_path']):'');
function phBtns(k){const has=!!imgURL(k),f=k==='banner'?'fban':'fav';return has?`<button type="button" class="btn sm" data-ph="adj:${k}">${ic('crop')}Ajustar</button><label class="btn sm" for="${f}">${ic('img')}Trocar</label><button type="button" class="btn sm gh" data-ph="rm:${k}">${ic('trash')}Remover</button>`:`<label class="btn sm" for="${f}">${ic('up')}${k==='banner'?'Adicionar banner':'Adicionar foto'}</label>`}
function paintEditors(){const b=$('#banEd'),a=$('#avEd');if(!b||!a)return;const bu=imgURL('banner'),au=imgURL('avatar');
b.style.backgroundImage=bu?`url('${bu}')`:'';b.textContent=bu?'':'+ Adicionar banner · 1600 × 500 px';a.style.backgroundImage=au?`url('${au}')`:'';a.textContent=au?'':'+ Foto';
$('#banB').innerHTML=bu?phBtns('banner'):'';$('#avB').innerHTML=phBtns('avatar')}
function readPF(){PF.name=$('#pn').value;PF.handle=$('#ph2').value.trim().replace(/^@/,'').toLowerCase();PF.role=$('#prl').value;PF.location=$('#ploc').value;PF.bio=$('#pbio').value;PF.links={};$$('[data-lk]').forEach(i=>{const v=i.value.trim();if(v)PF.links[i.dataset.lk]=v})}
function drawPrev(){const p=$('#pfprev');if(p)p.innerHTML=pfHeader({...PF,avatar_url:imgURL('avatar'),banner_url:imgURL('banner')})}
/* editor de recorte: arrastar, zoom e girar */
let CR=null;
const CRT={avatar:[400,400],banner:[1600,500]};
async function openCropper(src,kind){let img;try{img=await createImageBitmap(src)}catch(e){return toast('Não foi possível abrir essa imagem.')}
 CR={kind,src,img,z:1,x:0,y:0,rot:0};
 modal(`<h2 style="font-size:24px;padding-right:44px">Ajustar ${kind==='banner'?'banner':'foto de perfil'}</h2><p class="mu" style="margin:6px 0 0;font-size:14px">Arraste para posicionar e use o zoom para enquadrar.</p>
 <div class="crop ${kind}" id="crbox"><canvas id="crc"></canvas></div>
 <div class="crctl"><label for="crz">Zoom <input type="range" id="crz" min="1" max="4" step="0.01" value="1"></label><button type="button" class="btn sm" data-cr="rot">${ic('rot')}Girar</button><button type="button" class="btn sm gh" data-cr="reset">Centralizar</button></div>
 <div style="display:flex;gap:10px;justify-content:space-between;flex-wrap:wrap;margin-top:14px"><label class="btn gh" for="crf">${ic('img')}Escolher outra imagem</label><input type="file" id="crf" accept="image/png,image/jpeg,image/webp" hidden><div style="display:flex;gap:10px"><button type="button" class="btn" data-close>Cancelar</button><button type="button" class="btn pri" data-cr="ok">Aplicar</button></div></div>`);
 $('#md').classList.add('crm');
 const box=$('#crbox');let drag=null;
 box.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,ox:CR.x,oy:CR.y};box.setPointerCapture(e.pointerId)});
 box.addEventListener('pointermove',e=>{if(!drag)return;CR.x=drag.ox+e.clientX-drag.x;CR.y=drag.oy+e.clientY-drag.y;crDraw()});
 box.addEventListener('pointerup',()=>drag=null);box.addEventListener('pointercancel',()=>drag=null);
 box.addEventListener('wheel',e=>{e.preventDefault();CR.z=Math.min(4,Math.max(1,CR.z*(e.deltaY<0?1.06:1/1.06)));$('#crz').value=CR.z;crDraw()},{passive:false});
 requestAnimationFrame(crDraw)}
function crDims(W,H){const r=CR.rot%180!==0,iw=r?CR.img.height:CR.img.width,ih=r?CR.img.width:CR.img.height;return {iw,ih,s:Math.max(W/iw,H/ih)*CR.z}}
function crClamp(W,H){const {iw,ih,s}=crDims(W,H),mx=Math.max(0,(iw*s-W)/2),my=Math.max(0,(ih*s-H)/2);CR.x=Math.min(mx,Math.max(-mx,CR.x));CR.y=Math.min(my,Math.max(-my,CR.y))}
function crPaint(g,W,H,k){const {s}=crDims(W,H);g.save();g.translate((W/2+CR.x)*k,(H/2+CR.y)*k);g.rotate(CR.rot*Math.PI/180);const w=CR.img.width*s*k,h=CR.img.height*s*k;g.imageSmoothingQuality='high';g.drawImage(CR.img,-w/2,-h/2,w,h);g.restore()}
function crDraw(){const cv=$('#crc');if(!cv||!CR)return;const W=cv.clientWidth,H=cv.clientHeight,d=window.devicePixelRatio||1;if(!W)return;
 if(cv.width!==Math.round(W*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}crClamp(W,H);const g=cv.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);crPaint(g,W,H,1);
 g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=1;g.beginPath();for(const f of [1/3,2/3]){g.moveTo(W*f,0);g.lineTo(W*f,H);g.moveTo(0,H*f);g.lineTo(W,H*f)}g.stroke();
 if(CR.kind==='avatar'){g.fillStyle='rgba(5,8,15,.62)';g.beginPath();g.rect(0,0,W,H);g.arc(W/2,H/2,W/2-2,0,Math.PI*2,true);g.fill('evenodd');g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(W/2,H/2,W/2-2,0,Math.PI*2);g.stroke()}}
async function crApply(){const cv=$('#crc'),W=cv.clientWidth,H=cv.clientHeight,[TW,TH]=CRT[CR.kind],o=document.createElement('canvas');o.width=TW;o.height=TH;const g=o.getContext('2d');g.fillStyle='#0b111e';g.fillRect(0,0,TW,TH);crPaint(g,W,H,TW/W);
 const blob=await new Promise(r=>o.toBlob(r,'image/jpeg',.88));if(!blob)return toast('Não foi possível aplicar o recorte.');const k=PK[CR.kind];if(PF[k].url)URL.revokeObjectURL(PF[k].url);PF[k]={blob,url:URL.createObjectURL(blob),src:CR.src};
 close();paintEditors();drawPrev();toast('Pronto. Clique em Salvar perfil para publicar.')}
async function phAction(act,kind){const k=PK[kind];if(act==='rm'){if(PF[k].url)URL.revokeObjectURL(PF[k].url);PF[k]={};PF[kind+'_path']=null;paintEditors();drawPrev();toast(kind==='banner'?'Banner removido. Salve o perfil para confirmar.':'Foto removida. Salve o perfil para confirmar.');return}
 let src=PF[k].src;if(!src){try{src=await (await fetch(imgURL(kind))).blob()}catch(e){return toast('Não foi possível abrir a imagem atual.')}}openCropper(src,kind)}
async function saveProfile(){readPF();const er=$('#prerr');er.textContent='';
 if(PF.name.trim().length<2)return er.textContent='Digite seu nome.';if(PF.handle&&!/^[a-z0-9._]{3,30}$/.test(PF.handle))return er.textContent='Seu @ deve ter de 3 a 30 letras, números, ponto ou _.';
 const bad=LINKS.find(k=>PF.links[k.k]&&!/^https:\/\//.test(k.u(PF.links[k.k])));if(bad)return er.textContent=`Confira o link do ${bad.n}.`;
 const b=$('#psave');b.disabled=true;b.textContent='Salvando…';
 for(const kind of ['avatar','banner']){const k=PK[kind];if(PF[k].blob){const path=`${U().id}/${kind}-${Date.now()}.jpg`,{error:ue}=await sb.storage.from('perfis').upload(path,PF[k].blob,{contentType:'image/jpeg'});if(ue){b.disabled=false;b.textContent='Salvar perfil';return er.textContent='Não foi possível enviar a imagem. Tente de novo.'}PF[kind+'_path']=path}}
 const row={name:PF.name.trim(),handle:PF.handle||null,role:PF.role.trim()||'Designer',bio:PF.bio.trim()||null,location:PF.location.trim()||null,avatar_path:PF.avatar_path,banner_path:PF.banner_path,links:PF.links};
 const {error}=await sb.from('profiles').update(row).eq('id',U().id);b.disabled=false;b.textContent='Salvar perfil';
 if(!error){const old=['avatar','banner'].map(x=>PF['orig_'+x]).filter((x,i)=>x&&x!==PF[['avatar','banner'][i]+'_path']);if(old.length)sb.storage.from('perfis').remove(old);['av','bn'].forEach(k=>PF[k].url&&URL.revokeObjectURL(PF[k].url))}
 if(error)return er.textContent=String(error.message).includes('duplicate')?'Esse @ já está em uso. Escolha outro.':'Não foi possível salvar agora.';
 Object.assign(U(),row,{handle:row.handle||''});PF=null;renderActs();renderConta();toast('Perfil salvo')}

/* ===== PERFIL DO CRIADOR ===== */
/* ícones Lucide (ISC) */
const LU={
badge:'<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.75Z"/><path d="m9 12 2 2 4-4"/>',
star:'<path d="M11.52 2.3a.53.53 0 0 1 .95 0l2.31 4.68a2.12 2.12 0 0 0 1.6 1.16l5.16.76a.53.53 0 0 1 .3.9l-3.74 3.64a2.12 2.12 0 0 0-.61 1.88l.88 5.14a.53.53 0 0 1-.77.56l-4.62-2.43a2.12 2.12 0 0 0-1.97 0L6.4 21.01a.53.53 0 0 1-.77-.56l.88-5.13a2.12 2.12 0 0 0-.61-1.88L2.16 9.8a.53.53 0 0 1 .29-.9l5.17-.76a2.12 2.12 0 0 0 1.6-1.16z"/>',
briefcase:'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
ucheck:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/>',
uplus:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/>',
share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
cal:'<rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>',
pencil:'<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
ticket:'<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',
award:'<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'};
const lu=(n,c='')=>`<svg class="lu ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LU[n]}</svg>`;
/* selo Criador Top: nota 4,7 ou mais, com pelo menos 3 avaliações (uma nota só não basta) */
const TOPNOTA=4.7,TOPMIN=3,isTop=(r,n)=>Number(r)>=TOPNOTA&&Number(n)>=TOPMIN;
const topTag=sm=>`<span class="toptag${sm?' sm':''}" title="Nota 4,7 ou mais com pelo menos ${TOPMIN} avaliações">${lu('award')}Criador Top</span>`;
const nota=v=>Number(v).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1});
const plural=(n,s,p)=>`${nf(n)} ${n===1?s:p}`;
const pkey=p=>p.handle||p.id;
let CP=null;
async function renderPerfil(key){const v=$('[data-view=perfil]');v.innerHTML=`<div class="cp"><div class="cp-ban"></div><div class="cp-in"><div class="cp-load">Carregando perfil…</div></div></div>`;
 const {data:p,error}=await sb.rpc('creator_profile',{p_key:String(key)});
 if(error||!p){v.innerHTML=`<div class="cp"><div class="cp-in cp-nf">${lu('user')}<h2>Perfil não encontrado</h2><p>O endereço pode estar errado ou o perfil é privado.</p><a class="cb or" href="#arquivos">Explorar arquivos</a></div></div>`;return}
 CP=p;drawPerfil()}
function drawPerfil(){const p=CP,v=$('[data-view=perfil]');if(!p||!v)return;const me=U(),own=me?.id===p.id;
 const files=FILES.filter(f=>f.author_id===p.id&&f.status==='publicado');
 const bu=pubPerfil(p.banner_path),au=pubPerfil(p.avatar_path),withPrev=files.filter(f=>f.prev);
 const fill6=l=>Array.from({length:6},(_,i)=>l[i%l.length]);
 const coll=l=>`<div class="cp-col">${fill6(l.slice(0,6)).map(f=>`<div class="cp-t">${th(f,'auto')}</div>`).join('')}</div>`;
 /* capa: com 3+ arquivos vira mosaico; com menos, a capa do perfil ou a prévia desfocada */
 const ban=withPrev.length>=3?coll(withPrev):bu?`<div class="cp-one" style="background-image:url('${esc(bu)}')"></div>`:withPrev.length?`<div class="cp-one bl" style="background-image:url('${esc(withPrev[0].prev)}')"></div>`:files.length>=3?coll(files):'<div class="cp-empty"></div>';
 const r=p.rating?Number(p.rating):0,canRate=me&&!own,my=p.my_rating||0;
 const stars=[1,2,3,4,5].map(n=>`<button type="button" class="${n<=Math.round(my||r)?'on':''}${my&&n<=my?' my':''}" ${canRate?`data-rate="${n}" aria-label="Dar ${n} estrela${n>1?'s':''}"`:'tabindex="-1" aria-hidden="true"'}>${lu('star')}</button>`).join('');
 const since=p.created_at?new Date(p.created_at).toLocaleDateString('pt-BR',{month:'long',year:'numeric'}):'';
 const acts=own?`<a class="cb or" href="#conta">${lu('pencil')}Editar perfil</a><button class="cb" data-cpshare>${lu('share')}Compartilhar</button>`
  :`<button class="cb or" data-cphire>${lu('briefcase')}Contrate-me</button><button class="cb fw${p.following?' on':''}" data-cpfollow>${lu(p.following?'ucheck':'uplus')}${p.following?'Seguindo':'Seguir'}</button><button class="cb" data-cpshare>${lu('share')}Compartilhar</button><button class="cb gh" data-cpreport>${lu('flag')}Denunciar</button>`;
 const stat=(i,n,t)=>`<div class="cp-s"><span class="cp-si">${lu(i)}</span><div><b>${nf(n)}</b><span>${t}</span></div></div>`;
 const links=linksHTML(p.links);
 v.innerHTML=`<div class="cp"><div class="cp-ban">${ban}</div><div class="cp-in">
<div class="cp-head"><div class="cp-av"${au?` style="background-image:url('${esc(au)}')"`:''}>${au?'':initial(p.name)}${p.verified?`<span class="cp-vf" title="Perfil verificado">${lu('badge')}</span>`:''}</div>
<div class="cp-id"><div class="cp-nm"><h1>${esc(p.name||p.handle||'Criador')}</h1>${isTop(p.rating,p.ratings)?topTag():''}</div><div class="cp-h">${[p.handle?'@'+esc(p.handle):'',p.role?esc(p.role):''].filter(Boolean).join('<i></i>')}</div>
<div class="cp-rt"><div class="cp-st${canRate?' can':''}">${stars}</div><b>${r?nota(r):'—'}</b><span>${p.ratings?`(${plural(p.ratings,'avaliação','avaliações')})`:'Sem avaliações ainda'}</span>${my?`<em>Sua nota: ${my}</em>`:canRate?'<em>Clique nas estrelas para avaliar</em>':''}</div></div>
<div class="cp-act">${acts}</div></div>
<div class="cp-stats">${stat('layers',p.files,'Arquivos')}${stat('download',p.downloads,'Downloads')}${stat('heart',p.likes,'Curtidas')}${stat('users',p.followers,'Seguidores')}</div>
<div class="cp-body"><aside class="cp-card"><h3>Sobre</h3>${p.bio?`<p class="cp-bio">${esc(p.bio)}</p>`:`<p class="cp-bio mu2">${own?'Conte quem você é e o que você cria em Editar perfil.':'Este criador ainda não escreveu uma bio.'}</p>`}
<ul class="cp-meta">${p.location?`<li>${lu('pin')}${esc(p.location)}</li>`:''}${since?`<li>${lu('cal')}No PSD Brasil desde ${since}</li>`:''}</ul>${links?`<div class="cp-links">${links}</div>`:''}</aside>
<section><div class="cp-sh"><h2>Arquivos de ${esc((p.name||p.handle||'criador').length>22?(p.name||p.handle).split(' ')[0]:(p.name||p.handle||'criador'))}</h2><span>${plural(files.length,'arquivo','arquivos')}</span></div>${files.length?`<div class="grid">${files.map(card).join('')}</div>`:`<div class="cp-card cp-none">${lu('layers')}<p>${own?'Você ainda não publicou arquivos.':'Nenhum arquivo publicado ainda.'}</p>${own?`<a class="cb or" href="#enviar">Enviar arquivos</a>`:''}</div>`}</section></div>
</div></div>`}
async function cpRefresh(){const {data}=await sb.rpc('creator_profile',{p_key:String(CP.id)});if(data){CP=data;drawPerfil()}}
async function cpFollow(){const me=U();if(!me){location.hash='entrar';return toast('Entre para seguir criadores.')}const on=CP.following;
 const {error}=on?await sb.from('follows').delete().eq('follower',me.id).eq('creator',CP.id):await sb.from('follows').insert({creator:CP.id});
 if(error)return toast('Não foi possível agora. Tente de novo.');CP.following=!on;CP.followers=Math.max(0,CP.followers+(on?-1:1));drawPerfil();toast(on?'Você deixou de seguir':'Agora você segue '+(CP.name||'o criador').split(' ')[0])}
async function cpRate(n){const me=U();if(!me){location.hash='entrar';return toast('Entre para avaliar.')}
 const {error}=await sb.from('ratings').upsert({rater:me.id,creator:CP.id,stars:n},{onConflict:'rater,creator'});if(error)return toast('Não foi possível salvar sua avaliação.');toast('Obrigado pela avaliação!');cpRefresh()}
function cpShare(){const url=location.href.split('#')[0]+'#@'+pkey(CP),t=(CP.name||'Criador')+' no PSD Brasil';
 if(navigator.share)navigator.share({title:t,url}).catch(()=>{});else navigator.clipboard.writeText(url).then(()=>toast('Link do perfil copiado'),()=>toast(url,6000))}
function cpHire(){const links=linksHTML(CP.links);modal(`<div class="cpm"><h2>Contratar ${esc((CP.name||'').split(' ')[0]||'criador')}</h2><p class="mu">Fale direto com o criador pelos contatos que ele deixou no perfil.</p>${links?`<div class="cp-links big">${links}</div>`:`<div class="note">Este criador ainda não adicionou contatos ao perfil.</div>`}</div>`,1)}
function cpReport(){if(!U()){location.hash='entrar';return toast('Entre para denunciar.')}
 modal(`<div class="cpm"><h2>Denunciar perfil</h2><p class="mu">A equipe do PSD Brasil analisa cada denúncia. Quem foi denunciado não fica sabendo quem denunciou.</p><form id="frep"><div class="fl"><label for="rpm">Motivo</label><select class="in" id="rpm"><option>Arquivos copiados de outra pessoa</option><option>Conteúdo impróprio ou ofensivo</option><option>Perfil falso ou se passando por alguém</option><option>Spam ou golpe</option><option>Outro</option></select></div><div class="fl"><label for="rpd">Detalhes (opcional)</label><textarea class="in" id="rpd" rows="3" maxlength="500" placeholder="Conte o que aconteceu"></textarea></div><div class="err" id="rperr" role="alert"></div><button class="btn w100" style="background:var(--rd);border:0;color:#fff">Enviar denúncia</button></form></div>`,1)}
async function cpSendReport(){const reason=($('#rpm').value+($('#rpd').value.trim()?': '+$('#rpd').value.trim():'')).slice(0,600);
 const {error}=await sb.from('reports').insert({creator:CP.id,reason});if(error){$('#rperr').textContent='Não foi possível enviar agora. Tente de novo.';return}close();toast('Denúncia enviada. Obrigado por avisar.')}
/* quem enviou, na janela do arquivo */
function upBox(f){const nm=f.com?(f.auname||String(f.aut||'').replace(/^@/,'')||'Criador'):'Equipe PSD Brasil',av=f.auav?pubPerfil(f.auav):'',ver=f.auver||!f.com,link=f.author_id&&f.aupub!==false;
 return `<div class="upb"><div class="upb-av"${av?` style="background-image:url('${esc(av)}')"`:''}>${av?'':initial(nm)}</div><div class="upb-t"><small>Enviado por</small><b>${esc(nm)}${ver?lu('badge','upb-v'):''}</b>${isTop(f.aurt,f.aurn)||f.handle?`<span>${isTop(f.aurt,f.aurn)?topTag(1):''}${f.handle?'@'+esc(f.handle):''}</span>`:''}</div>${link?`<a class="btn sm" href="#@${esc(f.handle||f.author_id)}" data-close>${lu('user')}Ver perfil</a>`:''}</div>`}
/* criadores na busca */
let CRQ='';
async function findCreators(q){const box=$('#fcre');if(!box)return;q=(q||'').trim();CRQ=q;const s=q.replace(/^@/,'').replace(/[^\p{L}\p{N} _.-]/gu,'').trim();if(s.length<2||!sb){box.innerHTML='';return}
 const {data}=await sb.from('authors').select('id,handle,name,display,avatar_path,verified,rating,ratings').eq('pub',true).or(`name.ilike."*${s}*",handle.ilike."*${s}*"`).limit(8);
 if(CRQ!==q)return;if(!data?.length){box.innerHTML='';return}
 box.innerHTML=`<div class="crs"><h3>Criadores</h3><div class="crs-l">${data.map(a=>{const n=FILES.filter(f=>f.author_id===a.id&&f.status==='publicado').length,av=pubPerfil(a.avatar_path),nm=a.name||a.display;
  return `<a class="crs-i" href="#@${esc(a.handle||a.id)}"><span class="crs-av"${av?` style="background-image:url('${esc(av)}')"`:''}>${av?'':initial(nm)}</span><span class="crs-t"><b>${esc(nm)}${a.verified?lu('badge','upb-v'):''}${isTop(a.rating,a.ratings)?topTag(1):''}</b><small>${a.handle?'@'+esc(a.handle)+' · ':''}${plural(n,'arquivo','arquivos')}</small></span></a>`}).join('')}</div></div>`}

/* ===== ADMIN ===== */
let AT='visao',AF={st:'',src:'',q:''},AU='',ADMQ=[],admBusy=false,ADMCACHE=[];
const ADMTABS=[['visao','grid','Visão geral'],['enviar','up','Enviar PSDs'],['arquivos','folder','Catálogo'],['todos','grid','Todos os arquivos'],['moderacao','users','Moderação'],['usuarios','user','Usuários']];
const kpi=(t,v,s,go)=>`<div class="kpi${go?' lk2':''}"${go?` data-at="${go}" role="button" tabindex="0"`:''}><span>${t}</span><b>${v}</b><small>${s}</small></div>`;
const stTag=s=>s==='publicado'?'<span class="tag free">Publicado</span>':s==='em_analise'?'<span class="tag" style="background:rgba(255,210,31,.15);color:var(--ye)">Em análise</span>':'<span class="tag" style="background:rgba(255,90,90,.15);color:var(--rd)">Recusado</span>';
async function admAuthors(rows){const ids=[...new Set(rows.map(r=>r.author_id).filter(Boolean))],m={};if(ids.length){const {data}=await sb.from('authors').select('id,display,handle').in('id',ids);(data||[]).forEach(a=>m[a.id]=a)}return m}
async function renderAdmin(){const v=$('[data-view=admin]'),u=U();
if(!u||!u.is_admin){v.innerHTML=`<div class="wrap pg"><div class="gate">${ic('lock')}<h2>Área da equipe</h2><p>Esta página é só para a conta administradora do PSD Brasil.</p><a class="btn pri" href="#inicio" style="margin-top:12px">Voltar ao início</a></div></div>`;return}
v.innerHTML=`<div class="wrap pg"><div class="ph"><div><span class="soonb" style="background:rgba(49,168,255,.12);color:var(--cy);border-color:rgba(49,168,255,.35)">${ic('lock')}Conta administradora</span><h1 style="margin-top:12px">Painel administrativo</h1><p>Publique PSDs oficiais, cuide do catálogo, aprove a comunidade e gerencie planos.</p></div><button class="btn pri" data-at="enviar">${ic('up')}Enviar PSDs</button></div>
<div class="admg"><nav class="admnav" aria-label="Painel">${ADMTABS.map(t=>`<button class="${AT===t[0]?'on':''}" data-at="${t[0]}">${ic(t[1])}<span>${t[2]}</span>${t[0]==='moderacao'?'<em id="modc" hidden></em>':''}</button>`).join('')}</nav><div id="admc"><div class="empty">Carregando…</div></div></div></div>`;
sb.from('files').select('id',{count:'exact',head:true}).eq('status','em_analise').then(({count})=>{const e=$('#modc');if(e&&count){e.textContent=count;e.hidden=false}});
const c=$('#admc');
if(AT==='visao')return admVisao(c);if(AT==='enviar')return admEnviar(c);if(AT==='arquivos')return admArquivos(c);if(AT==='todos')return admTodos(c);if(AT==='moderacao')return admModeracao(c);if(AT==='usuarios')return admUsuarios(c)}

async function admVisao(c){const {data:s,error}=await sb.rpc('admin_stats');
 if(error||!s){c.innerHTML='<div class="empty">Não foi possível carregar os números. Confira se a atualização 04 do banco foi aplicada.</div>';return}
 const dias=s.por_dia||[],mx=Math.max(1,...dias.map(d=>d.n)),pp=s.por_plano||{},tot=Math.max(1,s.usuarios),arm=s.armazenamento||{},armT=Object.values(arm).reduce((a,b)=>a+(+b||0),0);
 const {data:rec}=await sb.from('files').select('id,title,category,format,status,preview_path,created_at,downloads,source').order('created_at',{ascending:false}).limit(6);
 c.innerHTML=`<div class="kpis">${kpi('Arquivos publicados',nf(s.publicados),`${nf(s.equipe)} da equipe · ${nf(s.comunidade)} da comunidade`,'arquivos')}${kpi('Em análise',nf(s.em_analise),s.em_analise?'Esperando sua aprovação':'Nada pendente','moderacao')}${kpi('Downloads',nf(s.downloads),`${nf(s.downloads_hoje)} hoje · ${nf(s.downloads_7d)} em 7 dias`)}${kpi('Usuários',nf(s.usuarios),`${nf(s.novos_7d)} novos em 7 dias`,'usuarios')}</div>
 <div class="admrow"><div class="wsp"><h3>Downloads nos últimos 14 dias</h3><div class="vbars">${dias.map(d=>`<div title="${esc(new Date(d.dia+'T12:00').toLocaleDateString('pt-BR'))}: ${d.n}"><i style="height:${Math.max(3,d.n/mx*100)}%"></i><span>${new Date(d.dia+'T12:00').getDate()}</span></div>`).join('')}</div></div>
 <div class="wsp"><h3>Usuários por plano</h3><div class="hbars">${[FREE,...PLANS].map(p=>{const n=+pp[p.id]||0;return `<div><span>${esc(p.n)}</span><div class="bar"><i style="width:${n/tot*100}%"></i></div><b>${nf(n)}</b></div>`}).join('')}</div>
 <h3 style="margin-top:20px">Armazenamento</h3><div class="hbars">${['arquivos','drive','previas','perfis'].map(b=>`<div><span>${{arquivos:'Arquivos oficiais',drive:'Drives',previas:'Prévias',perfis:'Fotos de perfil'}[b]}</span><div class="bar"><i style="width:${Math.min(100,(+arm[b]||0)/1073741824*100)}%"></i></div><b>${fsz(+arm[b]||0)}</b></div>`).join('')}</div><div class="hint">${fsz(armT)} usados de 1 GB no plano grátis do Supabase</div></div></div>
 <div class="wsp" style="margin-top:16px"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h3>Envios recentes</h3><button class="btn sm" data-at="arquivos">Ver todos</button></div><div class="adm" style="margin-top:12px">${(rec||[]).length?(rec||[]).map(r=>`<div class="fr2"><div class="tn" ${r.preview_path?`style="background-image:url('${esc(pubUrl(r.preview_path))}')"`:''}>${r.preview_path?'':esc(r.format)}</div><div><b>${esc(r.title)}</b><small>${esc(r.category)} · ${r.source==='equipe'?'Equipe':'Comunidade'} · ${new Date(r.created_at).toLocaleDateString('pt-BR')} · ${nf(r.downloads)} downloads</small></div><div class="ac">${stTag(r.status)}</div></div>`).join(''):'<div class="empty">Nenhum arquivo ainda. Comece em “Enviar PSDs”.</div>'}</div></div>`}

/* enviar PSDs oficiais em lote */
function aqItem(q){const dis=q.st!=='pronto'?'disabled':'',sel=(arr,cur)=>arr.map(x=>`<option${x===cur?' selected':''}>${esc(x)}</option>`).join('');
return `<div class="qi pb${q.st==='ok'?' ok':q.st==='erro'||q.file.size>ADMMAX?' er':''}" data-aq="${q.id}"><div><div class="tn" data-aqt="${q.id}" ${q.turl?`style="background-image:url('${q.turl}')"`:''}>${q.turl?'':esc(q.ext||'?')}</div>${q.st==='pronto'?`<label class="btn sm gh w100" style="margin-top:8px" for="aqp-${q.id}">${ic('img')}Prévia</label><input type="file" id="aqp-${q.id}" data-aqp="${q.id}" accept="image/png,image/jpeg,image/webp" hidden>`:''}</div><div>
<div class="top"><div class="nm">${esc(q.file.name)}<small>${fsz(q.file.size)} · ${esc(q.ext||'arquivo')}</small></div>${q.st==='pronto'?`<button class="btn sm gh" data-aqx="${q.id}" aria-label="Tirar da lista">${ic('x')}</button>`:''}</div>
<div class="fx"><input class="in t" data-af="title" data-aqi="${q.id}" maxlength="140" value="${esc(q.title)}" aria-label="Título" placeholder="Título do arquivo" ${dis}><select class="in" data-af="cat" data-aqi="${q.id}" aria-label="Categoria" ${dis}>${sel(CATS.map(c=>c[0]),q.cat)}</select><select class="in" data-af="fmt" data-aqi="${q.id}" aria-label="Formato" ${dis}>${sel(FMTS,q.fmt)}</select><select class="in" data-af="pro" data-aqi="${q.id}" aria-label="Licença" ${dis}><option value="0"${q.pro?'':' selected'}>Grátis</option><option value="1"${q.pro?' selected':''}>Premium</option></select>
<input class="in t" data-af="tags" data-aqi="${q.id}" maxlength="200" value="${esc(q.tags)}" placeholder="Palavras-chave separadas por vírgula (ex.: culto, jovens, azul)" aria-label="Palavras-chave" ${dis}>
<textarea class="in t" data-af="desc" data-aqi="${q.id}" maxlength="1000" placeholder="Descrição (opcional): o que vem no arquivo, fontes usadas, camadas…" aria-label="Descrição" style="min-height:70px" ${dis}>${esc(q.desc)}</textarea></div>
<label class="tg2"><input type="checkbox" class="sw" data-af="feat" data-aqi="${q.id}" ${q.feat?'checked':''} ${dis}>Colocar em destaque na página inicial</label>
<div class="pg2"><i data-aqb="${q.id}" style="width:${(q.pct*100).toFixed(1)}%"></i></div><div class="qs" data-aqs="${q.id}">${q.file.size>ADMMAX?`Maior que 5 GB, o máximo de um envio`:esc(q.msg||'Pronto para publicar')}</div></div></div>`}
function admAdd(fs){for(const f of fs){const ext=(f.name.split('.').pop()||'').toUpperCase().slice(0,5);const q={id:uid(),file:f,ext,title:f.name.replace(/\.[^.]+$/,'').replace(/[-_]+/g,' ').trim().slice(0,140),cat:CATS[0][0],fmt:FMT_EXT[ext]||'PSD',pro:false,feat:false,tags:'',desc:'',st:'pronto',pct:0,msg:''};ADMQ.push(q);
 const setT=()=>{const t=document.querySelector(`[data-aqt="${q.id}"]`);if(t){t.style.backgroundImage=`url('${q.turl}')`;t.textContent=''}};
 makeThumb(f,900).then(b=>{if(!b||q.custom)return;q.prev=b;q.turl=URL.createObjectURL(b);setT()});
 autoDetect(f).then(d=>{if(q.st!=='pronto')return;if(d.cat&&!q.catTouched){q.cat=d.cat;const e=document.querySelector(`[data-af="cat"][data-aqi="${q.id}"]`);if(e)e.value=d.cat}
  if(d.fmt&&!q.fmtTouched){q.fmt=d.fmt;const e=document.querySelector(`[data-af="fmt"][data-aqi="${q.id}"]`);if(e)e.value=d.fmt}
  if(d.cover&&!q.prev&&!q.custom){q.prev=d.cover;q.turl=URL.createObjectURL(d.cover);setT()}})}
 if(AT==='enviar'&&location.hash==='#admin')admEnviar($('#admc'))}
function admEnviar(c){const pend=ADMQ.filter(q=>q.st==='pronto'&&q.file.size<=ADMMAX);
 c.innerHTML=`<label class="dz big" id="adz" for="afin">${ic('up')}<b>Arraste os PSDs oficiais aqui</b><span class="mu">Vários de uma vez · sem limite de tamanho · publicados direto, sem análise</span><div class="fmts">${['PSD','PSB','PNG','AI','SVG','TTF','OTF','MP4','AEP','ZIP'].map(x=>`<span class="tag fmt">${x}</span>`).join('')}</div><input type="file" id="afin" multiple hidden></label>
 <div class="ql">${ADMQ.map(aqItem).join('')}</div>
 ${ADMQ.length?`<div style="display:flex;gap:10px;justify-content:flex-end;margin-top:16px;flex-wrap:wrap"><button class="btn gh" id="aqclr" ${admBusy?'disabled':''}>Limpar lista</button><button class="btn pri" id="aqgo" ${admBusy||!pend.length?'disabled':''}>${ic('up')}${admBusy?'Publicando…':pend.length?`Publicar ${pend.length} arquivo${pend.length===1?'':'s'}`:'Nada para publicar'}</button></div>`:''}
 <p class="hint" style="margin-top:14px">A prévia sai automaticamente da miniatura salva no PSD. Se o arquivo não tiver, use “Prévia” para escolher uma imagem JPG ou PNG.</p>`;
 const dz=$('#adz');['dragenter','dragover'].forEach(x=>dz.addEventListener(x,e=>{e.preventDefault();dz.classList.add('hv')}));['dragleave','drop'].forEach(x=>dz.addEventListener(x,e=>{e.preventDefault();dz.classList.remove('hv')}));dz.addEventListener('drop',e=>{if(!admBusy)admAdd(e.dataTransfer.files)})}
function aqSet(q,st,msg){q.st=st;q.msg=msg;const el=document.querySelector(`[data-aq="${q.id}"]`);if(!el)return;el.classList.toggle('ok',st==='ok');el.classList.toggle('er',st==='erro');const s=el.querySelector('.qs');if(s)s.textContent=msg}
async function admPublish(){if(admBusy)return;admBusy=true;admEnviar($('#admc'));let ok=0;
for(const q of ADMQ){if(q.st!=='pronto'||q.file.size>ADMMAX)continue;if(q.title.trim().length<2){aqSet(q,'erro','Dê um título ao arquivo');q.st='pronto';continue}
 aqSet(q,'enviando','Enviando… 0%');const id=uid(),path=`${id}/${safeName(q.file.name)}`;
 let st;try{st=await xhrUpload('arquivos',path,q.file,p=>{q.pct=p;const b=document.querySelector(`[data-aqb="${q.id}"]`);if(b)b.style.width=(p*100).toFixed(1)+'%';const s=document.querySelector(`[data-aqs="${q.id}"]`);if(s)s.textContent=`Enviando… ${Math.round(p*100)}%`})}
 catch(e){aqSet(q,'erro',upErr(e));continue}
 let prev=null;if(q.prev){prev=`equipe/${id}.jpg`;const {error:pe}=await sb.storage.from('previas').upload(prev,q.prev,{contentType:'image/jpeg'});if(pe)prev=null}
 const tags=q.tags.split(',').map(t=>t.trim().toLowerCase()).filter(Boolean).slice(0,15);
 const {error}=await sb.from('files').insert({title:q.title.trim(),category:q.cat,format:q.fmt,is_premium:q.pro,featured:q.feat,description:q.desc.trim()||null,tags,source:'equipe',author_id:U().id,status:'publicado',bucket:'arquivos',storage_path:path,preview_path:prev,size_bytes:q.file.size,storage:st});
 if(error){aqSet(q,'erro','Enviado, mas não registrado. Confira a atualização 04 do banco.');continue}
 q.pct=1;aqSet(q,'ok','Publicado no catálogo');ok++}
admBusy=false;await loadCatalog();admEnviar($('#admc'));if(ok)toast(`${ok} arquivo${ok>1?'s':''} publicado${ok>1?'s':''}`)}

/* catálogo completo */
async function admArquivos(c){c.innerHTML=`<div class="admf"><div class="sb" style="flex:1;min-width:220px"><svg class="i mu"><use href="#i-search"/></svg><input id="afq" placeholder="Buscar por título" value="${esc(AF.q)}" aria-label="Buscar"></div>
 <select class="sel" id="afs" aria-label="Situação"><option value="">Todas as situações</option><option value="publicado">Publicados</option><option value="em_analise">Em análise</option><option value="recusado">Recusados</option></select>
 <select class="sel" id="afo" aria-label="Origem"><option value="">Equipe e comunidade</option><option value="equipe">Equipe</option><option value="comunidade">Comunidade</option></select></div><div id="afl" class="adm"><div class="empty">Carregando…</div></div>`;
 $('#afs').value=AF.st;$('#afo').value=AF.src;
 let q=sb.from('files').select('*').order('created_at',{ascending:false}).limit(500);if(AF.st)q=q.eq('status',AF.st);if(AF.src)q=q.eq('source',AF.src);
 const {data,error}=await q;if(error){$('#afl').innerHTML='<div class="empty">Não foi possível carregar.</div>';return}
 ADMCACHE=data;const au=await admAuthors(data);ADMCACHE.forEach(r=>r._au=au[r.author_id]);admDrawList()}
function admRow(r,mod){const who=r.source==='equipe'?'Equipe':(r._au?.handle?'@'+r._au.handle:(r._au?.display||'Comunidade'));
return `<div class="fr2 ar"><div class="tn" ${r.preview_path?`style="background-image:url('${esc(pubUrl(r.preview_path))}')"`:''}>${r.preview_path?'':esc(r.format)}</div><div><b>${r.featured?'<span class="star" title="Em destaque">★</span> ':''}${esc(r.title)}</b><small>${esc(r.category)} · ${esc(r.format)} · ${r.is_premium?'Premium':'Grátis'} · ${fsz(r.size_bytes)} · ${esc(who)} · ${nf(r.downloads)} downloads · ${new Date(r.created_at).toLocaleDateString('pt-BR')}</small><div style="margin-top:6px">${stTag(r.status)}</div></div>
<div class="ac"><button class="btn sm gh icb" data-aget="${r.id}" data-b="${r.bucket}" data-p="${esc(r.storage_path)}" title="Baixar" aria-label="Baixar ${esc(r.title)}">${ic('dl')}</button>${mod?`<button class="btn sm go" data-ok="${r.id}">Aprovar</button><button class="btn sm" data-no="${r.id}">Recusar</button>`:`<button class="btn sm gh icb" data-afeat="${r.id}" title="${r.featured?'Tirar do destaque':'Destacar'}" aria-label="Destaque">${r.featured?'★':'☆'}</button>${r.status==='publicado'?`<button class="btn sm" data-unpub="${r.id}">Despublicar</button>`:`<button class="btn sm go" data-ok="${r.id}">Publicar</button>`}`}<button class="btn sm" data-aed="${r.id}">Editar</button><button class="btn sm gh icb" data-adel="${r.id}" title="Excluir" aria-label="Excluir ${esc(r.title)}">${ic('trash')}</button></div></div>`}
function admDrawList(){const el=$('#afl');if(!el)return;const q=AF.q.trim().toLowerCase(),l=ADMCACHE.filter(r=>!q||r.title.toLowerCase().includes(q));el.innerHTML=l.length?l.map(r=>admRow(r)).join(''):'<div class="empty">Nenhum arquivo encontrado.</div>'}
async function admModeracao(c){const {data,error}=await sb.from('files').select('*').eq('status','em_analise').order('created_at',{ascending:true}).limit(200);
 if(error){c.innerHTML='<div class="empty">Não foi possível carregar.</div>';return}ADMCACHE=data;const au=await admAuthors(data);ADMCACHE.forEach(r=>r._au=au[r.author_id]);
 c.innerHTML=data.length?`<p class="hint" style="margin:0 0 12px">Baixe para conferir antes de aprovar. Aprovados aparecem no catálogo na hora.</p><div class="adm" id="afl">${data.map(r=>admRow(r,true)).join('')}</div>`:`<div class="gate" style="margin:0 auto">${ic('check')}<h2>Tudo em dia</h2><p>Nenhum arquivo da comunidade esperando análise.</p></div>`}
async function adminSet(id,status){const {error}=await sb.from('files').update({status}).eq('id',id);if(error){toast('Não foi possível atualizar.');return}toast(status==='publicado'?'Arquivo publicado':status==='recusado'?'Arquivo recusado':'Arquivo despublicado');await loadCatalog();renderAdmin()}
async function admFeat(id){const r=ADMCACHE.find(x=>x.id===id);if(!r)return;const {error}=await sb.from('files').update({featured:!r.featured}).eq('id',id);if(error)return toast('Não foi possível atualizar.');r.featured=!r.featured;admDrawList();loadCatalog();toast(r.featured?'Colocado em destaque':'Tirado do destaque')}
function admEdit(id){const r=ADMCACHE.find(x=>x.id===id);if(!r)return;const sel=(arr,cur)=>arr.map(x=>`<option${x===cur?' selected':''}>${esc(x)}</option>`).join('');
 modal(`<h2 style="font-size:24px;padding-right:44px">Editar arquivo</h2><form id="faed" data-id="${r.id}" style="margin-top:14px"><div style="display:grid;grid-template-columns:120px minmax(0,1fr);gap:16px;align-items:start"><div><div class="tn" id="aedp" style="width:120px;aspect-ratio:4/5;border-radius:10px;background:#0b111e center/cover no-repeat ${r.preview_path?`url('${esc(pubUrl(r.preview_path))}')`:''};border:1px solid var(--ln)"></div><label class="btn sm gh w100" for="aedf" style="margin-top:8px">${ic('img')}Trocar prévia</label><input type="file" id="aedf" accept="image/png,image/jpeg,image/webp" hidden></div>
 <div><div class="fl"><label for="aet">Título</label><input class="in" id="aet" maxlength="140"></div><div class="lnk-g"><div class="fl"><label for="aec">Categoria</label><select class="in" id="aec">${sel(CATS.map(c=>c[0]),r.category)}</select></div><div class="fl"><label for="aef">Formato</label><select class="in" id="aef">${sel(FMTS,r.format)}</select></div></div>
 <div class="fl"><label for="aep">Licença</label><select class="in" id="aep"><option value="0"${r.is_premium?'':' selected'}>Grátis</option><option value="1"${r.is_premium?' selected':''}>Premium</option></select></div></div></div>
 <div class="fl"><label for="aeg">Palavras-chave</label><input class="in" id="aeg" maxlength="200" placeholder="separadas por vírgula"></div><div class="fl"><label for="aed">Descrição</label><textarea class="in" id="aed" maxlength="1000"></textarea></div>
 <label class="tg2"><input type="checkbox" class="sw" id="aeh" ${r.featured?'checked':''}>Em destaque na página inicial</label><div class="err" id="aerr" role="alert" style="margin-top:10px"></div>
 <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:6px"><button type="button" class="btn" data-close>Cancelar</button><button class="btn pri">Salvar</button></div></form>`);
 $('#aet').value=r.title;$('#aeg').value=(r.tags||[]).join(', ');$('#aed').value=r.description||'';ADMEDIT={id:r.id,prev:null}}
let ADMEDIT=null;
async function admSaveEdit(){const r=ADMCACHE.find(x=>x.id===ADMEDIT?.id),er=$('#aerr');if(!r)return;const title=$('#aet').value.trim();if(title.length<2)return er.textContent='Dê um título ao arquivo.';
 const row={title,category:$('#aec').value,format:$('#aef').value,is_premium:$('#aep').value==='1',featured:$('#aeh').checked,description:$('#aed').value.trim()||null,tags:$('#aeg').value.split(',').map(t=>t.trim().toLowerCase()).filter(Boolean).slice(0,15)};
 if(ADMEDIT.prev){const p=`equipe/${r.id}-${Date.now()}.jpg`,{error:pe}=await sb.storage.from('previas').upload(p,ADMEDIT.prev,{contentType:'image/jpeg'});if(pe)return er.textContent='Não foi possível enviar a prévia.';if(r.preview_path?.startsWith('equipe/'))sb.storage.from('previas').remove([r.preview_path]);row.preview_path=p}
 const {error}=await sb.from('files').update(row).eq('id',r.id);if(error)return er.textContent='Não foi possível salvar.';Object.assign(r,row);close();admDrawList();loadCatalog();toast('Arquivo atualizado')}
function admDelAsk(id){const r=ADMCACHE.find(x=>x.id===id);if(!r)return;modal(`<h2 style="font-size:22px;padding-right:44px">Excluir arquivo?</h2><p class="mu">“${esc(r.title)}” sai do catálogo${r.bucket==='arquivos'?' e o arquivo é apagado do servidor':''}. Não dá para desfazer.</p><div style="display:flex;gap:10px;margin-top:16px"><button class="btn" data-close>Cancelar</button><button class="btn" style="background:var(--rd);border:0;color:#fff" data-adelok="${r.id}">Excluir</button></div>`,1)}
async function admDel(id){const r=ADMCACHE.find(x=>x.id===id);if(!r)return;const {error}=await sb.from('files').delete().eq('id',id);if(error)return toast('Não foi possível excluir.');
 if(r.bucket==='arquivos'){if(r.storage==='b2')await fapi('/delete',{bucket:'arquivos',path:r.storage_path}).catch(()=>{});else await sb.storage.from('arquivos').remove([r.storage_path])}if(r.preview_path?.startsWith('equipe/'))await sb.storage.from('previas').remove([r.preview_path]);
 ADMCACHE=ADMCACHE.filter(x=>x.id!==id);close();admDrawList();loadCatalog();toast('Arquivo excluído')}

/* todos os arquivos de todos os usuários (Drives privados + arquivos do site) */
let AA={q:'',st:''},AALL=[];
async function admTodos(c){c.innerHTML=`<div class="admf"><div class="sb" style="flex:1;min-width:220px"><svg class="i mu"><use href="#i-search"/></svg><input id="aaq" placeholder="Buscar por arquivo, nome, e-mail ou @" value="${esc(AA.q)}" aria-label="Buscar em todos os arquivos"></div>
 <select class="sel" id="aas" aria-label="Situação"><option value="">Tudo</option><option value="privado">Privados (só no Drive)</option><option value="publicado">Publicados</option><option value="em_analise">Em análise</option><option value="recusado">Recusados</option></select></div>
 <div class="aasum" id="aasum"></div><div id="aal" class="adm"><div class="empty">Carregando…</div></div>`;
 $('#aas').value=AA.st;const {data,error}=await sb.rpc('admin_all_files');
 if(error){$('#aal').innerHTML='<div class="empty">Não foi possível carregar. Confira se a atualização 10 do banco foi aplicada.</div>';return}
 AALL=data||[];admTodosDraw()}
const stAll=s=>s==='privado'?'<span class="stt">Privado</span>':s==='publicado'?'<span class="stt an">Publicado</span>':s==='em_analise'?'<span class="stt rv">Em análise</span>':'<span class="stt" style="background:rgba(255,90,90,.15);color:var(--rd)">Recusado</span>';
function admTodosDraw(){const el=$('#aal');if(!el)return;const q=norm(AA.q).trim();
 const l=AALL.filter(r=>(!AA.st||r.status===AA.st)&&(!q||norm([r.name,r.owner_name,r.owner_email,r.owner_handle].join(' ')).includes(q)));
 const tot=l.reduce((s,r)=>s+Number(r.size_bytes||0),0),users=new Set(l.map(r=>r.owner).filter(Boolean)).size,priv=l.filter(r=>r.status==='privado').length;
 $('#aasum').innerHTML=`<span><b>${nf(l.length)}</b> ${l.length===1?'arquivo':'arquivos'}</span><span><b>${fsz(tot)}</b> no total</span><span><b>${nf(users)}</b> ${users===1?'usuário':'usuários'}</span><span><b>${nf(priv)}</b> ${priv===1?'privado':'privados'}</span>`;
 el.innerHTML=l.length?l.slice(0,400).map(r=>{const k=r.kind+':'+r.id,th=r.thumb?pubUrl(r.thumb):'';
  return `<div class="fr2"><div class="tn" ${th?`style="background-image:url('${esc(th)}')"`:''}>${th?'':esc(String(r.ext||'').slice(0,4))}</div><div><b>${esc(r.name)}</b><small>${esc(r.owner_name||'Sem nome')}${r.owner_email?' · '+esc(r.owner_email):''}${r.owner_handle?' · @'+esc(r.owner_handle):''} · ${fsz(r.size_bytes)} · ${new Date(r.created_at).toLocaleDateString('pt-BR')}${r.kind==='site'?' · enviado pelo painel':''} ${stAll(r.status)}</small></div><div class="ac"><button class="btn sm" data-aadl="${k}" aria-label="Baixar ${esc(r.name)}">${ic('dl')}</button>${r.owner?`<a class="btn sm gh" href="#@${esc(r.owner_handle||r.owner)}" aria-label="Perfil de ${esc(r.owner_name||'usuário')}">${ic('user')}</a>`:''}<button class="btn sm gh" data-aadel="${k}" aria-label="Excluir ${esc(r.name)}">${ic('trash')}</button></div></div>`}).join('')
  +(l.length>400?'<div class="empty">Mostrando os 400 mais recentes. Use a busca para achar os outros.</div>':''):'<div class="empty">Nada encontrado.</div>'}
const aaFind=k=>AALL.find(r=>r.kind+':'+r.id===k);
async function aaDownload(k){const r=aaFind(k);if(!r)return;const nm=r.kind==='drive'?r.name:String(r.path).split('/').pop();
 try{if(r.storage==='b2'){location.href=await fileLink(r.bucket,r.path,nm);return}
  const {data,error}=await sb.storage.from(r.bucket).createSignedUrl(r.path,300,{download:nm});if(error)throw error;location.href=data.signedUrl}catch(e){toast('Não foi possível gerar o link.')}}
function aaDelAsk(k){const r=aaFind(k);if(!r)return;modal(`<h2 style="font-size:22px;padding-right:40px">Excluir arquivo?</h2><p class="mu"><b>${esc(r.name)}</b>, de ${esc(r.owner_name||r.owner_email||'usuário')}, será apagado do armazenamento${r.file_id?' e tirado do site':''}. Não dá para desfazer.</p><div style="display:flex;gap:10px;margin-top:16px"><button class="btn" data-close>Cancelar</button><button class="btn" style="background:var(--rd);border:0;color:#fff" data-aadelok="${esc(k)}">Excluir</button></div>`,1)}
async function aaDelete(k){const r=aaFind(k);if(!r)return;
 try{if(r.file_id){const {error}=await sb.from('files').delete().eq('id',r.file_id);if(error)throw error}
  if(r.storage==='b2')await fapi('/delete',{bucket:r.bucket,path:r.path});else{const {error}=await sb.storage.from(r.bucket).remove([r.path]);if(error)throw error}
  if(r.kind==='drive'){const {error}=await sb.from('drive_items').delete().eq('id',r.id);if(error)throw error}
  if(r.thumb)sb.storage.from('previas').remove([r.thumb]).catch(()=>{})}catch(e){toast('Não foi possível excluir agora.');return}
 AALL=AALL.filter(x=>x!==r);close();admTodosDraw();loadCatalog();toast('Arquivo excluído')}

/* usuários e planos */
async function admUsuarios(c){c.innerHTML=`<div class="admf"><div class="sb" style="flex:1"><svg class="i mu"><use href="#i-search"/></svg><input id="auq" placeholder="Buscar por nome, e-mail ou @" value="${esc(AU)}" aria-label="Buscar usuários"></div></div><div id="aul" class="adm"><div class="empty">Carregando…</div></div><p class="hint" style="margin-top:12px">Enquanto o pagamento não é integrado, ative aqui o plano de quem pagou, com a validade certa. Ao vencer, a conta volta sozinha para o Grátis. Cada mudança fica no histórico de assinaturas.</p>`;admUsersLoad()}
let ADMU=[];
async function admUsersLoad(){const el=$('#aul');if(!el)return;const {data,error}=await sb.rpc('admin_users',{q:AU.trim()});
 if(error){el.innerHTML='<div class="empty">Não foi possível carregar. Confira se a atualização 04 do banco foi aplicada.</div>';return}
 ADMU=data;el.innerHTML=data.length?data.map(x=>{const val=x.plan==='gratis'?'':x.plan_until?'até '+new Date(x.plan_until).toLocaleDateString('pt-BR'):'Sem vencimento';
 return `<div class="fr2 ur"><div class="av" style="width:48px;height:48px">${initial(x.name)}</div><div><b>${esc(x.name||'Sem nome')} ${x.is_admin?'<span class="tag" style="background:rgba(49,168,255,.15);color:var(--cy)">Admin</span>':''}${x.can_upload===false?'<span class="tag blk">Envio bloqueado</span>':''}${x.can_publish===false?'<span class="tag blk">Publicação bloqueada</span>':''}</b><small>${esc(x.email)}${x.handle?' · @'+esc(x.handle):''} · desde ${new Date(x.created_at).toLocaleDateString('pt-BR')} · ${nf(x.arquivos)} arquivos · ${nf(x.downloads)} downloads${x.team_owner?' · membro de equipe':''}</small></div>
 <div class="ac"><span class="plv${x.plan==='gratis'?'':' pro'}"><b>${esc(planOf(x.plan).n)}</b>${val?`<i>${val}</i>`:''}</span><button class="btn sm" data-uplan="${x.id}" data-uname="${esc(x.name||x.email)}" data-ucur="${x.plan}" data-uuntil="${x.plan_until||''}">Mudar plano</button><button class="btn sm gh" data-uacc="${x.id}">${ic('gear')}Acessos</button></div></div>`}).join(''):'<div class="empty">Ninguém encontrado.</div>'}
function admAccModal(id){const x=ADMU.find(u=>u.id===id);if(!x)return;const adm=x.is_admin;
modal(`<h2 style="font-size:24px;padding-right:40px">Acessos da conta</h2><p class="mu" style="margin:6px 0 16px">${esc(x.name||'Sem nome')} · ${esc(x.email)}</p>
${adm?'<div class="note">Esta é uma conta de administrador: os acessos não podem ser bloqueados e a conta não pode ser apagada por aqui.</div>':`
<form id="facc" data-uid="${x.id}"><label class="acc"><span><b>Enviar arquivos</b><small>Subir arquivos para o Drive dele</small></span><input type="checkbox" class="sw" id="acu" ${x.can_upload!==false?'checked':''}></label>
<label class="acc"><span><b>Publicar na comunidade</b><small>Criar publicações que aparecem no site</small></span><input type="checkbox" class="sw" id="acp" ${x.can_publish!==false?'checked':''}></label>
<div class="err" id="accerr" role="alert"></div><button class="btn pri w100" style="margin-top:6px">Salvar acessos</button></form>
<div class="dz2x"><b>Apagar conta</b><p>Apaga o login, o perfil, os arquivos do Drive e as publicações dessa pessoa. Não dá para desfazer.</p><button class="btn sm" style="background:var(--rd);border:0;color:#fff" data-udelask="${x.id}">${ic('trash')}Apagar conta</button></div>`}`,1)}
async function admSaveAccess(){const f=$('#facc'),id=f.dataset.uid,b=f.querySelector('button');b.disabled=true;b.textContent='Salvando…';
 const {error}=await sb.rpc('admin_set_access',{uid:id,p_upload:$('#acu').checked,p_publish:$('#acp').checked});b.disabled=false;b.textContent='Salvar acessos';
 if(error){$('#accerr').textContent='Não foi possível salvar. Confira se a atualização 11 do banco foi aplicada.';return}close();toast('Acessos salvos');admUsersLoad()}
function admDelUserAsk(id){const x=ADMU.find(u=>u.id===id);if(!x)return;modal(`<h2 style="font-size:22px;padding-right:40px">Apagar a conta de ${esc(x.name||x.email)}?</h2><p class="mu">Vão ser apagados o login (${esc(x.email)}), o perfil, todos os arquivos do Drive e as publicações no site. Não dá para desfazer.</p><div class="fl"><label for="udc">Para confirmar, digite APAGAR</label><input class="in" id="udc" autocomplete="off"></div><div class="err" id="uderr" role="alert"></div><div style="display:flex;gap:10px;margin-top:10px"><button class="btn" data-close>Cancelar</button><button class="btn" style="background:var(--rd);border:0;color:#fff" data-udelok="${x.id}">Apagar conta</button></div>`,1)}
async function admDelUser(id){if(($('#udc').value||'').trim().toUpperCase()!=='APAGAR'){$('#uderr').textContent='Digite APAGAR para confirmar.';return}
 const b=$('[data-udelok]');b.disabled=true;b.textContent='Apagando…';
 /* primeiro os arquivos guardados no armazenamento, depois a conta */
 const {data:all}=await sb.rpc('admin_all_files');const mine=(all||[]).filter(r=>r.owner===id);
 for(const r of mine){try{if(r.storage==='b2')await fapi('/delete',{bucket:r.bucket,path:r.path});else await sb.storage.from(r.bucket).remove([r.path]);if(r.thumb)await sb.storage.from('previas').remove([r.thumb])}catch(e){}}
 const {error}=await sb.rpc('admin_delete_user',{uid:id});if(error){b.disabled=false;b.textContent='Apagar conta';$('#uderr').textContent='Não foi possível apagar a conta. Confira se a atualização 11 do banco foi aplicada.';return}
 close();toast('Conta apagada');admUsersLoad();loadCatalog()}
function admPlanModal(id,name,cur,until){const keep=cur&&cur!=='gratis',ul=until?new Date(until).toLocaleDateString('pt-BR'):'';modal(`<h2 style="font-size:24px;padding-right:40px">Mudar plano</h2><p class="mu" style="margin:6px 0 16px">${esc(name)}</p><form id="fuplan" novalidate data-uid="${id}" data-until="${esc(until||'')}"><div class="fl"><label for="upl">Plano</label><select class="in" id="upl">${[FREE,...PLANS].map(p=>`<option value="${p.id}"${p.id===cur?' selected':''}>${esc(p.n)}${p.id==='gratis'?'':' — R$ '+p.p+'/mês'}</option>`).join('')}</select></div><div class="fl"><label for="upd">Validade</label><select class="in" id="upd">${keep?`<option value="keep" selected>Manter a validade atual: ${until?'vence em '+ul:'sem vencimento (cortesia)'}</option>`:''}<option value="30">30 dias (mensal)</option><option value="90">90 dias (trimestral)</option><option value="365">1 ano (anual)</option><option value="7">7 dias (teste)</option><option value="0">Sem vencimento (cortesia)</option></select></div><div class="fl"><label for="upv">Valor recebido (opcional)</label><input class="in" id="upv" inputmode="decimal" placeholder="Ex.: 49,90"></div><div class="fl"><label for="upn">Observação (opcional)</label><input class="in" id="upn" maxlength="200" placeholder="Ex.: PIX recebido em 31/12"></div><div class="err" id="uperr" role="alert"></div><button class="btn pri w100">Salvar plano</button></form>`,1)}
async function admSetPlan(){const f=$('#fuplan'),id=f.dataset.uid,plan=$('#upl').value,uv=$('#upd').value,until=f.dataset.until,
 days=uv==='keep'?(until?Math.max(1,Math.ceil((new Date(until)-Date.now())/864e5)):0):+uv,v=$('#upv').value.trim().replace(/\./g,'').replace(',','.'),amount=v?Math.round(parseFloat(v)*100):null;
 if(v&&!(amount>=0)){$('#uperr').textContent='Valor inválido.';return}
 const b=f.querySelector('button');b.disabled=true;b.textContent='Salvando…';
 const {error}=await sb.rpc('admin_set_plan',{uid:id,new_plan:plan,days:plan==='gratis'?null:(days||null),amount_cents:amount,note:$('#upn').value.trim()||null});
 b.disabled=false;b.textContent='Salvar plano';if(error){$('#uperr').textContent='Não foi possível mudar o plano. Confira se a atualização 05 do banco foi aplicada.';return}
 close();toast(`Plano salvo: ${planOf(plan).n}${plan==='gratis'?'':days?` por ${days} dia${days>1?'s':''}`:' sem vencimento'}`);admUsersLoad();if(id===U().id){await loadUser((await sb.auth.getSession()).data.session);renderActs()}}

/* ===== CONFIGURAÇÕES ===== */
function renderConfig(){const v=$('[data-view=config]'),u=U();
const seg=(key,opts)=>`<div class="seg" role="group">${opts.map(o=>`<button type="button" class="${P[key]===o[0]?'on':''}" data-pref="${key}" data-val="${o[0]}" aria-pressed="${P[key]===o[0]}">${o[1]}</button>`).join('')}</div>`;
const tog=(key,label)=>`<input type="checkbox" class="sw" data-pt="${key}" ${P[key]?'checked':''} aria-label="${label}">`;
const opt=(t,d,ctl)=>`<div class="opt2"><div><b>${t}</b><small>${d}</small></div>${ctl}</div>`;
v.innerHTML=`<div class="wrap pg"><div class="ph"><div><h1>Configurações</h1><p>${u?'Suas preferências ficam salvas na sua conta e valem em qualquer aparelho em que você entrar.':'Suas preferências ficam salvas neste aparelho. Entre na sua conta para levá-las a qualquer lugar.'}</p></div></div>
<div class="cfg"><nav class="cfgnav" aria-label="Seções">${[['cf-ap','img','Aparência'],['cf-nv','arrow','Navegação'],['cf-ct','grid','Catálogo'],...(u?[['cf-pr','user','Privacidade']]:[]),['cf-co','lock','Conta'],['cf-de','gear','Este aparelho']].map(x=>`<a href="#config" data-go="${x[0]}">${ic(x[1])}${x[2]}</a>`).join('')}</nav>
<div class="cfgs">
<section class="cfgc" id="cf-ap"><h2>Aparência</h2><p>Deixe o PSD Brasil do seu jeito.</p>
${opt('Cor de destaque','Botões, seleções e links',seg('accent',[['azul','<i class="dot" style="background:#31a8ff"></i>Azul Ps'],['verde','<i class="dot" style="background:#2fe08a"></i>Verde'],['amarelo','<i class="dot" style="background:#ffd21f"></i>Amarelo']]))}
${opt('Tamanho do texto','Aumenta textos e botões em todo o site',seg('texto',[['normal','Normal'],['grande','Grande']]))}
${opt('Grade de arquivos','Quantos arquivos cabem por linha',seg('grade',[['confortavel','Confortável'],['compacta','Compacta']]))}</section>
<section class="cfgc" id="cf-nv"><h2>Navegação</h2><p>Movimento e rolagem.</p>
${opt('Animações','Entradas suaves, janela do editor e efeitos nos cartões',seg('motion',[['completo','Completas'],['reduzido','Reduzidas']]))}
${opt('Rolagem suave','Rolagem com inércia no computador',tog('suave','Rolagem suave'))}</section>
<section class="cfgc" id="cf-ct"><h2>Catálogo</h2><p>Como os arquivos aparecem para você.</p>
${opt('Mostrar arquivos Premium','Desligue para ver só arquivos grátis',tog('premium','Mostrar arquivos Premium'))}
${opt('Ordem padrão','Como a lista de arquivos abre',seg('ordem',[['pop','Mais baixados'],['new','Recentes'],['az','A–Z']]))}</section>
${u?`<section class="cfgc" id="cf-pr"><h2>Privacidade</h2><p>Controle o que os outros veem no seu perfil.</p>
${opt('Perfil público visível','Quando desligado, sua página @ não aparece para ninguém',tog('perfil_publico','Perfil público visível'))}
${opt('Mostrar links de contato','Instagram, WhatsApp e outros links no seu perfil',tog('mostrar_links','Mostrar links de contato'))}</section>
<section class="cfgc" id="cf-co"><h2>Conta</h2><p>${esc(u.email)}</p>
${opt('Perfil','Foto, banner, bio e links',`<a class="btn" href="#conta" data-ctgo="perfil">Editar perfil</a>`)}
${opt('Plano e uso','Downloads, Drive e créditos de IA',`<a class="btn" href="#conta" data-ctgo="plano">Ver plano</a>`)}
${opt('Senha','Troque a senha de acesso',`<a class="btn" href="#conta" data-ctgo="seguranca">Trocar senha</a>`)}
${opt('Sair','Encerrar a sessão neste aparelho',`<button type="button" class="btn gh" id="logout">Sair</button>`)}</section>`
:`<section class="cfgc" id="cf-co"><h2>Conta</h2><p>Entre para salvar suas preferências, editar seu perfil e enviar arquivos.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn go" href="#cadastrar">Criar conta grátis</a><a class="btn" href="#entrar">Entrar</a></div></section>`}
<section class="cfgc" id="cf-de"><h2>Este aparelho</h2><p>Volte tudo ao padrão do PSD Brasil.</p>${opt('Restaurar padrão','Cor, texto, animações, rolagem e catálogo',`<button type="button" class="btn" id="cfreset">Restaurar</button>`)}</section>
</div></div></div>`}

/* ===== EFEITOS ===== */
let io=null,rvT=null;
function reveal(){const root=document.documentElement;if(reduced()){root.classList.remove('js-rv');return}root.classList.add('js-rv');
 io=io||new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;el.classList.add('vis');io.unobserve(el);setTimeout(()=>{el.style.transitionDelay=''},1000)}),{rootMargin:'0px 0px -6% 0px',threshold:.06});
 let n=0;$$('.view.on .sh,.view.on .card:not(.mq .card),.view.on .cat,.view.on .st,.view.on .pl,.view.on .fbar,.view.on .cta,.view.on .faq details,.view.on .band2>*,.view.on .qt .qc,.view.on .cfgc,.view.on .lock,.view.on .sc,.view.on .fr2,.view.on .pf-ban').forEach(el=>{if(el.classList.contains('rv'))return;el.classList.add('rv');el.style.transitionDelay=(n++%6)*55+'ms';io.observe(el)});clearTimeout(rvC);rvC=setTimeout(rvCheck,1200)}
let rvC=0;function rvCheck(){$$('.rv:not(.vis)').forEach(el=>{const b=el.getBoundingClientRect();if(b.top<innerHeight&&b.bottom>0){el.classList.add('vis');io?.unobserve(el)}})}
addEventListener('scroll',()=>{clearTimeout(rvC);rvC=setTimeout(rvCheck,250)},{passive:true});
new MutationObserver(()=>{clearTimeout(rvT);rvT=setTimeout(reveal,40)}).observe($('#app'),{childList:true,subtree:true});
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn,.chip,.seg button');if(!b||reduced())return;const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2,sp=document.createElement('span');sp.className='rp';sp.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(sp);setTimeout(()=>sp.remove(),650)});
const hdr=$('header'),topB=$('#totop');addEventListener('scroll',()=>{const y=scrollY;hdr.classList.toggle('sc',y>8);topB.classList.toggle('on',y>700)},{passive:true});topB.onclick=()=>toTop();
$('.hero').addEventListener('pointermove',e=>{if(reduced())return;const h=e.currentTarget,r=h.getBoundingClientRect();h.style.setProperty('--mx',(e.clientX-r.left)+'px');h.style.setProperty('--my',(e.clientY-r.top)+'px')});
if(matchMedia('(pointer:fine)').matches){document.addEventListener('pointermove',e=>{if(reduced())return;const c=e.target.closest?.('.card');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--ry',(((e.clientX-r.left)/r.width-.5)*7).toFixed(2)+'deg');c.style.setProperty('--rx',((.5-(e.clientY-r.top)/r.height)*7).toFixed(2)+'deg')},{passive:true});
 document.addEventListener('pointerout',e=>{const c=e.target.closest?.('.card');if(c&&!c.contains(e.relatedTarget)){c.style.removeProperty('--rx');c.style.removeProperty('--ry')}})}

/* ===== PÁGINAS LEGAIS ===== */
const LEGAL_UPD='2 de janeiro de 2027';
const mailC=()=>CFG.contato?`<a href="mailto:${esc(CFG.contato)}">${esc(CFG.contato)}</a>`:'o contato informado no site';
const LEGAL={
termos:['Termos de uso',()=>`<p>Estes termos valem para quem usa o PSD Brasil (o "site"), com ou sem conta. Ao criar uma conta você concorda com eles.</p>
<h2>1. O que é o PSD Brasil</h2><p>Uma comunidade e banco de arquivos para designers: PSDs, mockups, fontes, PNGs e outros arquivos editáveis enviados pela equipe do site e por criadores da comunidade, além de um Drive para guardar e publicar seus arquivos.</p>
<h2>2. Sua conta</h2><ul><li>Para criar conta você precisa ter 18 anos ou autorização do seu responsável legal.</li><li>Use dados verdadeiros e guarde sua senha. O que for feito com a sua conta é responsabilidade sua.</li><li>Podemos suspender contas que violem estes termos, enviem conteúdo de terceiros sem autorização ou tentem burlar os limites dos planos.</li></ul>
<h2>3. Planos e limites</h2><ul><li>O plano Grátis permite baixar arquivos marcados como Grátis, dentro do limite diário.</li><li>Os planos Premium (Lite, Pro, Plus e Business) liberam os arquivos Premium e os limites descritos na página de Planos.</li><li>O plano pago vale pelo período contratado. Ao vencer sem renovação, a conta volta para o Grátis; seus arquivos do Drive não são apagados, mas você só envia novos arquivos dentro do espaço do Grátis.</li><li>Recursos marcados como "em breve" estão em construção e entram no plano quando forem lançados, sem custo extra. Eles não fazem parte do que é entregue hoje.</li><li>No Premium Business, o dono da conta pode incluir até 10 pessoas, que dividem downloads, créditos e Drive. O dono pode ver o histórico de downloads e de créditos da equipe.</li><li>Você pode cancelar quando quiser; o acesso continua até o fim do período já pago. Compras feitas pela internet podem ser desistidas em até 7 dias, conforme o Código de Defesa do Consumidor.</li></ul>
<h2>4. Licença dos arquivos</h2><ul><li>Arquivos baixados podem ser usados em projetos pessoais e comerciais, inclusive para clientes.</li><li>Não é permitido revender, redistribuir, compartilhar ou publicar o arquivo editável original (como está ou com poucas mudanças), nem colocá-lo em outros bancos de arquivos.</li><li>Fotos, marcas, logotipos e pessoas que aparecem em prévias e mockups servem só de exemplo e não fazem parte da licença.</li></ul>
<h2>5. Arquivos que você envia</h2><ul><li>Você só pode enviar arquivos que criou ou que tem direito de distribuir.</li><li>Ao publicar na comunidade, você continua dono do arquivo e autoriza o PSD Brasil a exibi-lo e a disponibilizá-lo para download nas condições destes termos.</li><li>A equipe revisa os envios e pode recusar ou remover qualquer arquivo.</li><li>Arquivos guardados no seu Drive e não publicados são privados.</li></ul>
<h2>6. O que não é permitido</h2><p>Conteúdo ilegal, de ódio, sexual, violento, que viole direitos de terceiros, vírus ou arquivos maliciosos, e o uso de robôs para baixar arquivos em massa.</p>
<h2>7. Responsabilidade</h2><p>Trabalhamos para manter o site no ar e os arquivos íntegros, mas o serviço pode ter interrupções. Confira cada arquivo antes de entregar um trabalho.</p>
<h2>8. Mudanças e contato</h2><p>Podemos atualizar estes termos e avisaremos no site quando houver mudança importante. Dúvidas: ${mailC()}.</p>`],
privacidade:['Política de privacidade',()=>`<p>Esta política explica quais dados o PSD Brasil coleta, para quê e quais são os seus direitos, conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018).</p>
<h2>1. Dados que coletamos</h2><ul><li><b>Conta:</b> nome, e-mail, senha (guardada de forma criptografada) e o que você faz (designer, social media etc.).</li><li><b>Perfil:</b> foto, banner, @, cidade, bio e links que você decidir preencher. O perfil público pode ser visto por qualquer pessoa, a menos que você o desligue em Configurações.</li><li><b>Uso:</b> arquivos que você baixa, favorita, envia ao Drive ou publica, e o seu plano.</li><li><b>Preferências:</b> cor, tamanho do texto e outras escolhas, guardadas no seu aparelho e na sua conta.</li></ul>
<h2>2. Para que usamos</h2><ul><li>Criar e manter sua conta e fazer o login.</li><li>Aplicar os limites do seu plano (downloads por dia, espaço do Drive).</li><li>Mostrar seus arquivos publicados e seu perfil na comunidade.</li><li>Atender pedidos de suporte e avisar sobre mudanças importantes.</li></ul><p>Não vendemos seus dados e não usamos anúncios de terceiros que rastreiam você.</p>
<h2>3. Com quem compartilhamos</h2><p>Os dados da conta ficam no Supabase (banco de dados, login, fotos de perfil e prévias). Os arquivos enviados ficam no Backblaze B2 e passam pelo Cloudflare na hora do envio e do download. O site é hospedado no GitHub Pages. Esses serviços têm servidores fora do Brasil, principalmente nos Estados Unidos, e tratam os dados só para fazer o site funcionar. Também podemos informar dados quando a lei exigir.</p>
<h2>4. No Premium Business</h2><p>O dono da equipe vê o nome, o e-mail e o histórico de downloads e de créditos de quem está na equipe dele.</p>
<h2>5. Acesso da equipe aos arquivos</h2><p>A equipe administradora do PSD Brasil pode acessar os arquivos enviados, inclusive os que estão só no seu Drive, exclusivamente para moderação, análise de denúncias, suporte que você pedir, segurança do site e cumprimento da lei. Esse acesso não é usado para nenhum outro fim, e os arquivos privados não são publicados nem repassados.</p>
<h2>6. Por quanto tempo</h2><p>Enquanto sua conta existir. Se você pedir a exclusão, apagamos a conta e os arquivos do seu Drive, guardando só o que a lei obrigar.</p>
<h2>7. Seus direitos</h2><p>Você pode pedir a confirmação e o acesso aos seus dados, a correção, a exclusão, a portabilidade e informações sobre com quem compartilhamos. Boa parte você mesmo edita em Minha conta. Para o resto, escreva para ${mailC()}.</p>
<h2>8. Cookies e armazenamento</h2><p>Usamos o armazenamento do navegador só para manter você conectado e lembrar suas preferências. Não usamos cookies de publicidade.</p>
<h2>9. Segurança</h2><p>O acesso aos dados é protegido por regras no banco: cada pessoa só vê o próprio Drive e os próprios dados, e só a equipe administradora tem acesso mais amplo, nos casos do item 5. Mesmo assim, nenhum sistema é 100% seguro; use uma senha forte e só sua.</p>`],
direitos:['Direitos autorais',()=>`<p>O PSD Brasil respeita os direitos de quem cria. Todo arquivo da comunidade passa por revisão antes de ser publicado, mas erros podem acontecer.</p>
<h2>Encontrou um arquivo seu publicado sem autorização?</h2><p>Escreva para ${mailC()} com:</p><ul><li>o link ou o nome do arquivo no PSD Brasil;</li><li>a prova de que a obra é sua (arquivo original, publicação anterior, portfólio);</li><li>seu nome e um contato.</li></ul><p>Tiramos o arquivo do ar enquanto analisamos e respondemos em até 5 dias úteis. Contas que enviam conteúdo de terceiros de forma repetida são encerradas.</p>
<h2>Arquivos da equipe PSD Brasil</h2><p>Os arquivos marcados como "Equipe PSD Brasil" são criados pela equipe do site. A licença de uso está nos <a href="#termos">Termos de uso</a>.</p>`]};
function renderLegal(k){const L=LEGAL[k];$('[data-view=legal]').innerHTML=`<div class="wrap pg"><article class="legal"><nav>${Object.entries(LEGAL).map(([id,v])=>`<a class="chip${id===k?' on':''}" href="#${id}">${v[0]}</a>`).join('')}</nav><h1>${L[0]}</h1><p class="upd">Atualizado em ${LEGAL_UPD}</p>${L[1]()}</article></div>`;document.title=L[0]+' — PSD Brasil'}

/* ===== ROTEADOR ===== */
const R={config:renderConfig,inicio:renderHome,arquivos:renderArquivos,agentes:renderAgentes,sites:renderSites,drive:renderDrive,enviar:renderEnviar,planos:renderPlanos,entrar:renderEntrar,cadastrar:renderCadastrar,conta:renderConta,admin:renderAdmin};
function render(keepScroll){let r=decodeURIComponent(location.hash.slice(1)),arg=null;
if(r.startsWith('@')&&r.length>1){arg=r.slice(1);r='perfil'}else if(LEGAL[r]){arg=r;r='legal'}else if(!R[r])r='inicio';
if(r!=='legal')document.title='PSD Brasil — PSDs editáveis, mockups e arquivos para designers';
if((r==='entrar'||r==='cadastrar')&&U()){location.hash='inicio';return}
$$('.view').forEach(v=>v.classList.toggle('on',v.dataset.view===r));$$('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===r));$('#nav').classList.remove('open');
if(r==='perfil'){if(sb)renderPerfil(arg)}else if(r==='legal')renderLegal(arg);else R[r]();if(!keepScroll)toTop(true)}
addEventListener('hashchange',()=>render());

/* ===== EVENTOS ===== */
document.addEventListener('click',async e=>{const t=e.target,c=s=>t.closest(s);let x;
if(c('[data-close]')||t.id==='ov'){close();if(!c('a'))return}
if(x=c('[data-eye]')){const i=x.parentElement.querySelector('input');const show=i.type==='password';i.type=show?'text':'password';x.setAttribute('aria-label',show?'Ocultar senha':'Mostrar senha');x.style.color=show?'var(--cy)':'';return}
if(c('a.au'))return;
if(c('[data-sortnew]')){F.sort='new';F.q='';F.cat='';F.fmt=[];F.lic='';F.src=''}
if(x=c('[data-q]')){F.q=x.dataset.q;F.cat='';F.fmt=[];F.lic='';F.src=''}
if(x=c('[data-cat]')){F.cat=x.dataset.cat;F.q='';F.fmt=[];F.lic='';F.src=''}
if(x=c('[data-src]')){F.src=x.dataset.src;F.q='';F.cat=''}
if(c('[data-q],[data-cat],[data-src]')&&location.hash==='#arquivos'){renderArquivos();window.scrollTo(0,0)}
if(x=c('.card')){openFile(x.dataset.id);return}
if(x=c('[data-plan]')){choosePlan(x.dataset.plan);return}
if(c('[data-goplans]')){close();location.hash='planos';return}
if(x=c('[data-uacc]')){admAccModal(x.dataset.uacc);return}
if(x=c('[data-udelask]')){admDelUserAsk(x.dataset.udelask);return}
if(x=c('[data-udelok]')){admDelUser(x.dataset.udelok);return}
if(x=c('[data-uplan]')){admPlanModal(x.dataset.uplan,x.dataset.uname,x.dataset.ucur,x.dataset.uuntil);return}
if(x=c('[data-trm]')){teamRemove(x.dataset.trm,false);return}
if(c('[data-tleave]')){modal(`<h2 style="font-size:22px;padding-right:40px">Sair da equipe?</h2><p class="mu">Sua conta volta para o plano Grátis. Seus arquivos do Drive continuam com você.</p><div style="display:flex;gap:8px;margin-top:16px"><button class="btn gh" data-close>Cancelar</button><button class="btn" data-tleave2>Sair da equipe</button></div>`,1);return}
if(c('[data-tleave2]')){close();teamRemove(U().id,true);return}
if(x=c('[data-dl]')){doDownload(x.dataset.dl);return}
if(x=c('[data-fav]')){toggleFav(x.dataset.fav);return}
if(x=c('[data-dt]')){DT=x.dataset.dt;renderDrive();return}
if(x=c('[data-get]')){getDrive(x.dataset.get);return}
if(x=c('[data-pub]')){pubForm(x.dataset.pub);return}
if(x=c('[data-edt]')){editForm(x.dataset.edt);return}
if(c('[data-cpfollow]')){cpFollow();return}
if(x=c('[data-rate]')){cpRate(+x.dataset.rate);return}
if(c('[data-cpshare]')){cpShare();return}
if(c('[data-cphire]')){cpHire();return}
if(c('[data-cpreport]')){cpReport();return}
if(x=c('[data-del]')){confirmDel(x.dataset.del);return}
if(x=c('[data-dodel]')){x.disabled=true;doDelete(x.dataset.dodel);return}
if(x=c('[data-ct]')){if(CT==='perfil'&&$('#fprof'))readPF();CT=x.dataset.ct;renderConta();return}
if(x=c('[data-qx]')){const i=Q.findIndex(q=>q.id===x.dataset.qx);if(i>=0){if(Q[i].turl)URL.revokeObjectURL(Q[i].turl);Q.splice(i,1)}renderEnviar();return}
if(t.closest('#qclr')){Q.splice(0).forEach(q=>q.turl&&URL.revokeObjectURL(q.turl));renderEnviar();return}
if(t.closest('#qgo')){runQueue();return}
if(t.closest('#psave')){e.preventDefault();saveProfile();return}
if(x=c('[data-ph]')){const [a,k]=x.dataset.ph.split(':');phAction(a,k);return}
if(x=c('[data-cr]')){const a=x.dataset.cr;if(!CR)return;if(a==='rot'){CR.rot=(CR.rot+90)%360;crDraw()}else if(a==='reset'){CR.x=0;CR.y=0;CR.z=1;$('#crz').value=1;crDraw()}else if(a==='ok')crApply();return}
if(x=c('[data-pref]')){const k=x.dataset.pref,v=x.dataset.val;if(k==='ordem')F.sort=v;await savePrefs({[k]:v});renderConfig();return}
if(x=c('[data-go]')){e.preventDefault();const el=document.getElementById(x.dataset.go);if(el){lenis?lenis.scrollTo(el,{offset:-90}):el.scrollIntoView({behavior:'smooth',block:'start'})}return}
if(x=c('[data-ctgo]')){CT=x.dataset.ctgo;return}
if(t.closest('#cfreset')){Object.keys(P).forEach(k=>delete P[k]);Object.assign(P,PDEF);F.sort=P.ordem;await savePrefs({});renderConfig();return}
if(x=c('[data-at]')){AT=x.dataset.at;if(location.hash!=='#admin')location.hash='admin';else renderAdmin();return}
if(x=c('[data-aqx]')){const i=ADMQ.findIndex(q=>q.id===x.dataset.aqx);if(i>=0){if(ADMQ[i].turl)URL.revokeObjectURL(ADMQ[i].turl);ADMQ.splice(i,1)}admEnviar($('#admc'));return}
if(t.closest('#aqclr')){ADMQ.splice(0).forEach(q=>q.turl&&URL.revokeObjectURL(q.turl));admEnviar($('#admc'));return}
if(t.closest('#aqgo')){admPublish();return}
if(x=c('[data-afeat]')){admFeat(x.dataset.afeat);return}
if(x=c('[data-aed]')){admEdit(x.dataset.aed);return}
if(x=c('[data-adel]')){admDelAsk(x.dataset.adel);return}
if(x=c('[data-aadl]')){aaDownload(x.dataset.aadl);return}
if(x=c('[data-aadelok]')){aaDelete(x.dataset.aadelok);return}
if(x=c('[data-aadel]')){aaDelAsk(x.dataset.aadel);return}
if(x=c('[data-adelok]')){x.disabled=true;admDel(x.dataset.adelok);return}
if(x=c('[data-ok]')){adminSet(x.dataset.ok,'publicado');return}
if(x=c('[data-no]')){adminSet(x.dataset.no,'recusado');return}
if(x=c('[data-unpub]')){adminSet(x.dataset.unpub,'em_analise');return}
if(x=c('[data-aget]')){const {data,error}=await sb.storage.from(x.dataset.b).createSignedUrl(x.dataset.p,300,{download:true});if(error)return toast('Não foi possível gerar o link.');location.href=data.signedUrl;return}
if(c('[data-google]')){const {error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:SITE}});if(error)toast('Login com Google indisponível no momento.');return}
if(t.id==='logout'){await sb.auth.signOut();PF=null;location.hash='inicio';toast('Você saiu da conta');return}
if(t.id==='forgot'){e.preventDefault();const em=($('#le')?.value||'').trim();if(!okMail(em)){$('#lerr').textContent='Digite seu e-mail acima e clique de novo em “Esqueci minha senha”.';return}
 const {error}=await sb.auth.resetPasswordForEmail(em,{redirectTo:SITE});$('#lerr').textContent='';toast(error?authErr(error):'Se existir uma conta com esse e-mail, enviamos um link para criar uma nova senha.',6000);return}
if(t.id==='fbtn'){$('#side').classList.toggle('open');return}
if(t.id==='fclr'){Object.assign(F,{q:'',fmt:[],lic:'',src:'',cat:''});renderArquivos();return}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='Enter'&&e.target.classList?.contains('card'))openFile(e.target.dataset.id)});
document.addEventListener('input',e=>{const t=e.target;
if(t.id==='crz'&&CR){CR.z=+t.value;crDraw();return}
if(t.dataset.af){const q=ADMQ.find(y=>y.id===t.dataset.aqi);if(q&&['title','tags','desc'].includes(t.dataset.af))q[t.dataset.af]=t.value;return}
if(t.id==='afq'){AF.q=t.value;admDrawList();return}
if(t.id==='aaq'){AA.q=t.value;clearTimeout(window._aaT);window._aaT=setTimeout(admTodosDraw,150);return}
if(t.id==='auq'){AU=t.value;clearTimeout(window._auT);window._auT=setTimeout(admUsersLoad,300);return}
if(t.dataset.qf){const q=Q.find(y=>y.id===t.dataset.q);if(q&&t.dataset.qf==='title')q.title=t.value;return}
if(t.closest('#fprof')&&PF){readPF();if(t.id==='pbio')$('#bioc').textContent=t.value.length;drawPrev()}});
document.addEventListener('change',e=>{const t=e.target;
if(t.dataset.qf){const q=Q.find(y=>y.id===t.dataset.q);if(!q)return;const f=t.dataset.qf;if(f==='pub'){q.pub=t.checked;t.closest('.qi').classList.toggle('pb',q.pub);qCover(q)}else if(f==='pro')q.pro=t.value==='1';else{q[f]=t.value;if(f==='cat'){q.catTouched=true;q.auto=false}if(f==='fmt')q.fmtTouched=true}return}
if(t.id==='fin2'){addQueue([...t.files]);t.value='';return}
if(t.dataset.qcv){const q=Q.find(y=>y.id===t.dataset.qcv),f=t.files[0];t.value='';if(!q||!f)return;if(!/^image\/(png|jpe?g|webp)$/.test(f.type))return toast('Escolha uma imagem JPG, PNG ou WebP.');shrink(f,900).then(b=>{if(!b)return toast('Não foi possível ler essa imagem.');q.thumb=b;q.custom=true;if(q.turl)URL.revokeObjectURL(q.turl);q.turl=URL.createObjectURL(b);qCover(q)});return}
if(t.id==='ecv'){const f=t.files[0];t.value='';if(!f)return;if(!/^image\/(png|jpe?g|webp)$/.test(f.type))return toast('Escolha uma imagem JPG, PNG ou WebP.');shrink(f,900).then(b=>{if(!b)return toast('Não foi possível ler essa imagem.');ECV=b;const el=$('#ecvp');if(el){el.style.backgroundImage=`url('${URL.createObjectURL(b)}')`;el.textContent=''}});return}
if(t.id==='pcv'){const f=t.files[0];t.value='';if(!f)return;if(!/^image\/(png|jpe?g|webp)$/.test(f.type))return toast('Escolha uma imagem JPG, PNG ou WebP.');shrink(f,900).then(b=>{if(!b)return toast('Não foi possível ler essa imagem.');PCV=b;const el=$('#pcvp');if(el){el.style.backgroundImage=`url('${URL.createObjectURL(b)}')`;el.textContent=''}});return}
if(t.id==='afin'){admAdd([...t.files]);t.value='';return}
if(t.dataset.aqp){const q=ADMQ.find(y=>y.id===t.dataset.aqp),f=t.files[0];t.value='';if(!q||!f)return;shrink(f,900).then(b=>{if(!b)return toast('Não foi possível ler essa imagem.');q.prev=b;q.custom=true;if(q.turl)URL.revokeObjectURL(q.turl);q.turl=URL.createObjectURL(b);const el=document.querySelector(`[data-aqt="${q.id}"]`);if(el){el.style.backgroundImage=`url('${q.turl}')`;el.textContent=''}});return}
if(t.dataset.af){const q=ADMQ.find(y=>y.id===t.dataset.aqi);if(!q)return;const f=t.dataset.af;if(f==='feat')q.feat=t.checked;else if(f==='pro')q.pro=t.value==='1';else{q[f]=t.value;if(f==='cat')q.catTouched=true;if(f==='fmt')q.fmtTouched=true}return}
if(t.id==='aas'){AA.st=t.value;admTodosDraw();return}
if(t.id==='afs'||t.id==='afo'){AF.st=$('#afs').value;AF.src=$('#afo').value;admArquivos($('#admc'));return}
if(t.id==='aedf'&&ADMEDIT){const f=t.files[0];t.value='';if(!f)return;shrink(f,900).then(b=>{if(!b)return toast('Não foi possível ler essa imagem.');ADMEDIT.prev=b;$('#aedp').style.backgroundImage=`url('${URL.createObjectURL(b)}')`});return}
if(t.id==='fban'||t.id==='fav'||t.id==='crf'){const f=t.files[0],k=t.id==='crf'?CR?.kind:t.id==='fban'?'banner':'avatar';t.value='';if(!f||!k)return;if(!/^image\/(png|jpe?g|webp)$/.test(f.type))return toast('Escolha uma imagem JPG, PNG ou WebP.');openCropper(f,k);return}
if(t.dataset.pt){savePrefs({[t.dataset.pt]:t.checked});return}
if(t.id==='crz'&&CR){CR.z=+t.value;crDraw();return}
if(!t.closest('#side')&&t.id!=='fsort')return;
if(t.dataset.fmt){F.fmt=$$('#side [data-fmt]:checked').map(i=>i.dataset.fmt)}else if(t.name==='lic')F.lic=t.value;else if(t.name==='src')F.src=t.value;else if(t.id==='fcat')F.cat=t.value;else if(t.id==='fsort')F.sort=t.value;drawGrid()});
document.addEventListener('submit',async e=>{const t=e.target;e.preventDefault();
if(t.id==='bigsearch'){goSearch($('#bq').value,'');return}
if(t.id==='pubf'){doPublish(t.dataset.id);return}
if(t.id==='edtf'){doEdit(t.dataset.id);return}
if(t.id==='fcpn'){applyCoupon(t.dataset.plan);return}
if(t.id==='frep'){cpSendReport();return}
if(t.id==='facc'){admSaveAccess();return}
if(t.id==='faed'){admSaveEdit();return}
if(t.id==='fuplan'){admSetPlan();return}
if(t.id==='ftadd'){teamAdd();return}
if(t.id==='fprof'){saveProfile();return}
if(t.id==='flogin'){const em=$('#le').value.trim().toLowerCase(),pw=$('#lp').value,er=$('#lerr');if(!okMail(em))return er.textContent='Digite um e-mail válido.';if(!pw)return er.textContent='Digite sua senha.';
 const b=$('#lbtn');b.disabled=true;b.textContent='Entrando…';er.textContent='';const {error}=await sb.auth.signInWithPassword({email:em,password:pw});b.disabled=false;b.textContent='Entrar';if(error)er.textContent=authErr(error);return}
if(t.id==='fsign'){const n=$('#sn').value.trim(),em=$('#se').value.trim().toLowerCase(),pw=$('#sp').value,er=$('#serr');if(n.length<2)return er.textContent='Digite seu nome.';if(!okMail(em))return er.textContent='Digite um e-mail válido.';if(pw.length<8)return er.textContent='A senha precisa ter no mínimo 8 caracteres.';if(!$('#st').checked)return er.textContent='Aceite os termos para continuar.';
 const b=$('#sbtn');b.disabled=true;b.textContent='Criando sua conta…';er.textContent='';const {data,error}=await sb.auth.signUp({email:em,password:pw,options:{data:{name:n,role:$('#sr').value},emailRedirectTo:SITE}});b.disabled=false;b.textContent='Criar conta grátis';
 if(error)return er.textContent=authErr(error);
 if(!data.session){$('#fsign').innerHTML=`<h1>Confirme seu e-mail</h1><p class="s">Enviamos um link de confirmação para <b>${esc(em)}</b>. Abra o e-mail, clique no link e depois entre com sua senha.</p><a class="btn pri w100" href="#entrar">Ir para Entrar</a>`}return}
if(t.id==='fnew'||t.id==='fpass'){const pw=(t.id==='fnew'?$('#np'):$('#np2')).value,er=t.id==='fnew'?$('#nerr'):$('#pserr');if(pw.length<8)return er.textContent='A senha precisa ter no mínimo 8 caracteres.';const {error}=await sb.auth.updateUser({password:pw});if(error)return er.textContent=authErr(error);if(t.id==='fnew')close();else t.reset();toast('Senha atualizada');return}
});

/* ===== INÍCIO ===== */
F.sort=P.ordem;applyPrefs();renderActs();render();
{const y=$('#ano');if(y)y.textContent=new Date().getFullYear();const fs=$('#fsup');if(fs&&CFG.instagram)fs.insertAdjacentHTML('beforeend',`<a href="https://www.instagram.com/${esc(String(CFG.instagram).replace(/^@/,''))}/" target="_blank" rel="noopener">Instagram</a>`);if(fs&&CFG.contato)fs.insertAdjacentHTML('beforeend',`<a href="mailto:${esc(CFG.contato)}">Fale com a equipe</a>`)}
if(!sb){toast('Configuração do servidor ausente: preencha o config.js.',8000);return}
Promise.all([loadPlans(),loadCatalog()]).then(()=>render(true));
let first=true;
sb.auth.onAuthStateChange((ev,session)=>{setTimeout(async()=>{
 if(ev==='PASSWORD_RECOVERY')newPassModal();
 if(ev==='TOKEN_REFRESHED')return;
 await loadUser(session);
 if(ev==='SIGNED_IN'||ev==='SIGNED_OUT'||ev==='INITIAL_SESSION')await loadCatalog();
 renderActs();
 if(ev==='SIGNED_IN'&&!first){const p=S.pending;setPending(null);if(p&&p!=='gratis'){location.hash='planos';setTimeout(()=>choosePlan(p),80);return}if(/^#(entrar|cadastrar)$/.test(location.hash)||!location.hash){toast(`Olá, ${(U()?.name||'').split(' ')[0]}! Você está conectado.`);location.hash=U()?.is_admin?'admin':'inicio';return}}
 if(ev==='SIGNED_OUT'){S.favs=[];PF=null}
 first=false;if(!upBusy)render(true)},0)});
})();
