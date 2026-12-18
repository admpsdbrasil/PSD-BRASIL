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
const CATS=[['Igreja & Gospel',3912,8,0],['Flyers de Evento',8120,5,3],['Social Media',12306,1,1],['Mockups',2145,6,4],['Natal',4980,2,1],['Ano Novo',1730,3,0],['Futebol',2870,0,2],['Delivery & Food',4118,7,0],['Fontes',860,4,5],['PNG & Recortes',18240,10,0],['Vetores & Ícones',9731,9,2],['Templates de Vídeo',1204,8,3]];
const TREND=['Natal','Ano Novo','Culto','Mockup','Futebol','Delivery','Conferência','Fontes'];
const PLANS=[
{id:'lite',n:'Premium Lite',d:'Para começar a criar',p:'34,90',dia:'1,16',dl:10,ia:200,gb:5,mx:'500 MB',mxb:500,f:['10 downloads por dia','200 créditos de IA por mês','+2 milhões de arquivos para baixar','Drive com 5 GB, arquivos de até 500 MB','Gestão com até 60 clientes','40 projetos por mês','120 orçamentos por mês','30 marcas e 40 personagens','Site sem anúncios','Acesso ao Academy']},
{id:'pro',n:'Premium Pro',d:'Para freelancers e criadores',p:'49,90',dia:'1,66',dl:20,ia:400,gb:10,mx:'1 GB',mxb:1024,f:['20 downloads por dia','400 créditos de IA por mês','+2 milhões de arquivos para baixar','Drive com 10 GB, arquivos de até 1 GB','Gestão com até 250 clientes','150 projetos por mês','350 orçamentos por mês','100 marcas e 150 personagens','Site sem anúncios','Acesso ao Academy']},
{id:'plus',n:'Premium Plus',d:'Para quem baixa muito',p:'89,90',dia:'3,00',dl:40,ia:600,gb:20,mx:'2 GB',mxb:2048,pop:1,f:['40 downloads por dia','600 créditos de IA por mês','+2 milhões de arquivos para baixar','Drive com 20 GB, arquivos de até 2 GB','Gestão com até 2.000 clientes','1.500 projetos por mês','2.000 orçamentos por mês','300 marcas e 500 personagens','Site sem anúncios','Acesso ao Academy']},
{id:'business',n:'Premium Business',d:'Para agências e equipes',or:1,p:'299,90',dia:'10,00',dl:100,ia:3000,gb:100,mx:'5 GB',mxb:5120,f:['100 downloads por dia para toda a equipe','3.000 créditos de IA por mês compartilhados','+2 milhões de arquivos para baixar','Drive com 100 GB, arquivos de até 5 GB','Gestão com clientes sem limite','Projetos sem limite','5.000 orçamentos por mês','1.000 marcas e 1.000 personagens','Site sem anúncios','Acesso ao Academy','Equipe com até 10 pessoas','Downloads, créditos e Drive compartilhados','Histórico de quem baixou e gastou créditos']}];
const FREE={id:'gratis',n:'Grátis',dl:3,ia:20,gb:1,mx:'100 MB',mxb:100};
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


const FAQ=[['O PSD Brasil é grátis?','Sim. Com a conta grátis você baixa arquivos marcados como Grátis, usa créditos de IA para testar os agentes e guarda arquivos no Drive. Os planos Premium liberam todos os arquivos, mais downloads por dia e mais espaço.'],['Posso usar os arquivos em trabalhos para clientes?','Sim. Arquivos baixados podem ser usados em projetos pessoais e comerciais, inclusive para clientes. Só não é permitido revender ou redistribuir o arquivo original como está.'],['Como funcionam os créditos de IA?','Cada plano recebe créditos todo mês. Cada agente mostra quantos créditos usa por geração. No Business, os créditos são compartilhados pela equipe.'],['Posso enviar meus próprios PSDs?','Sim. Envie para o Meu Drive e, se quiser, publique na comunidade. Cada arquivo passa por revisão da equipe antes de aparecer para todos.'],['Posso cancelar quando quiser?','Sim. O plano continua ativo até o fim do período já pago e não renova depois do cancelamento.'],['O que muda no Premium Business?','Equipe com até 10 pessoas, downloads, créditos e Drive compartilhados, e histórico de quem baixou e gastou créditos.']];


/* ===== CONFIG E SUPABASE ===== */
const CFG = window.PSDB_CONFIG || {};
const sb = (CFG.supabaseUrl && CFG.supabaseAnonKey && window.supabase) ? window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey) : null;
const SITE = CFG.siteUrl || (location.origin + location.pathname);
const MAXUP = CFG.maxUploadBytes || 52428800;
let FILES = DEMO.slice(), REAL = false;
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
function modal(html,sm){const m=$('#md');m.className='md'+(sm?' sm':'');m.innerHTML=`<button class="mx" data-close aria-label="Fechar">${ic('x')}</button>`+html;$('#ov').classList.add('on');document.body.style.overflow='hidden'}
function close(){$('#ov').classList.remove('on');document.body.style.overflow=''}
const U=()=>S.user;
const planOf=id=>PLANS.find(p=>p.id===id)||FREE;
const dlUsed=()=>S.usage?.downloads_today||0;
const hash=s=>[...String(s)].reduce((h,c)=>(h*31+c.charCodeAt(0))|0,7);
const pubUrl=p=>p&&sb?sb.storage.from('previas').getPublicUrl(p).data.publicUrl:null;
const safeName=n=>n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w.\-]+/g,'-').replace(/-+/g,'-').slice(-80)||'arquivo';
const uid=()=>crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2);
const FMT_EXT={PSD:'PSD',PSB:'PSD',PNG:'PNG',JPG:'PNG',JPEG:'PNG',WEBP:'PNG',AI:'Vetor',EPS:'Vetor',SVG:'Vetor',PDF:'Vetor',TTF:'Fonte',OTF:'Fonte',WOFF:'Fonte',WOFF2:'Fonte',AEP:'Vídeo',MP4:'Vídeo',MOV:'Vídeo',MOGRT:'Vídeo'};
const ERR={login_required:'Entre na sua conta para continuar.',premium_required:'Este arquivo é Premium. Assine um plano para baixar.',limit_reached:'Você atingiu o limite de downloads de hoje.',not_found:'Arquivo não encontrado.',no_credits:'Seus créditos de IA acabaram este mês.'};
const errCode=e=>{const m=String(e?.message||e||'');return Object.keys(ERR).find(k=>m.includes(k))};
function authErr(e){const m=String(e?.message||'').toLowerCase();
 if(m.includes('invalid login'))return 'E-mail ou senha incorretos.';
 if(m.includes('not confirmed'))return 'Confirme seu e-mail pelo link que enviamos antes de entrar.';
 if(m.includes('already registered')||m.includes('already been registered'))return 'Já existe uma conta com esse e-mail. Entre.';
 if(m.includes('rate')||m.includes('seconds'))return 'Muitas tentativas seguidas. Aguarde um pouco e tente de novo.';
 if(m.includes('password'))return 'Senha fraca: use no mínimo 8 caracteres.';
 return 'Não foi possível continuar agora. Tente de novo.'}

/* ===== ARQUIVOS DO BANCO → CARTÕES ===== */
function fromDb(r,au){const h=Math.abs(hash(r.id));return {id:r.id,t:r.title,cat:r.category,fmt:r.format,pro:r.is_premium,com:r.source==='comunidade',
 aut:r.source==='comunidade'?'@'+(au[r.author_id]?.display||'criador'):'Equipe PSD Brasil',handle:au[r.author_id]?.handle||'',big:r.title.split(/\s+/)[0],sub:r.category,lay:[0,1,3,2][h%4],pal:h%PAL.length,ra:'4/5',
 dl:r.downloads,size:Math.max(.1,+(r.size_bytes/1048576).toFixed(1)),date:-new Date(r.created_at).getTime(),prev:pubUrl(r.preview_path),status:r.status,author_id:r.author_id}}
async function loadCatalog(){if(!sb)return;
 const {data,error}=await sb.from('files').select('*').eq('status','publicado').order('downloads',{ascending:false}).limit(1000);
 if(error||!data)return;
 if(!data.length){FILES=DEMO.slice();REAL=false;return}
 const ids=[...new Set(data.map(r=>r.author_id).filter(Boolean))],au={};
 if(ids.length){const {data:a}=await sb.from('authors').select('id,display,handle').in('id',ids);(a||[]).forEach(x=>au[x.id]=x)}
 FILES=data.map(r=>fromDb(r,au));REAL=true}
async function loadUser(session){
 if(!session){Object.assign(S,{user:null,usage:null,drive:[],favs:[],got:[]});return}
 const id=session.user.id;
 const [p,u,d,f,g]=await Promise.all([sb.from('profiles').select('*').eq('id',id).maybeSingle(),sb.rpc('my_usage'),
  sb.from('drive_items').select('*').order('created_at',{ascending:false}),sb.from('favorites').select('file_id'),
  sb.from('downloads').select('file_id').order('created_at',{ascending:false}).limit(300)]);
 const pd=p.data||{};S.user={id,email:session.user.email,name:pd.name||session.user.email.split('@')[0],role:pd.role||'Designer',created_at:pd.created_at||session.user.created_at,handle:pd.handle||'',bio:pd.bio||'',location:pd.location||'',avatar_path:pd.avatar_path||null,banner_path:pd.banner_path||null,links:pd.links||{},plan:'gratis',credits:0,is_admin:false};
 S.usage=u.data||null;if(S.usage){S.user.plan=S.usage.plan;S.user.credits=S.usage.credits;S.user.is_admin=!!S.usage.is_admin}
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
const autor=f=>f.com?(f.handle?`<a class="au" href="#@${esc(f.handle)}" data-close>@${esc(f.handle)}</a>`:esc(f.aut)):'<span class="vf">✔</span> Equipe PSD Brasil';
const lic=f=>f.pro?`<span class="tag pro">${ic('crown')}Premium</span>`:`<span class="tag free">Grátis</span>`;
function card(f){return `<article class="card" data-id="${esc(f.id)}" tabindex="0"><div style="position:relative"><span class="lic">${lic(f)}</span>${th(f)}</div><div class="cm"><h3>${esc(f.t)}</h3><div class="tg"><span class="tag fmt">${esc(f.fmt)}</span><span class="tag fmt">${esc(f.cat)}</span></div><div class="row"><span>${autor(f)}</span><span>${ic('dl')} ${nf(f.dl)}</span></div></div></article>`}
const demoNote=()=>REAL?'':'<p class="demo">Arquivos de exemplo: os arquivos reais aparecem aqui assim que a equipe publicar.</p>';

/* ===== HEADER ===== */
const pubPerfil=p=>p&&sb?sb.storage.from('perfis').getPublicUrl(p).data.publicUrl:'';
const initial=n=>esc((n||'?').trim()[0]?.toUpperCase()||'?');
function renderActs(){const u=U(),a=$('#acts');if(!u){a.innerHTML=`<a class="btn gh hide-lg" href="#planos">Ver planos</a><a class="btn" href="#entrar">Entrar</a><a class="btn go hide-md" href="#cadastrar">Cadastre-se grátis</a>`;return}
const p=planOf(u.plan),av=u.avatar_path?` style="background:center/cover url('${esc(pubPerfil(u.avatar_path))}');color:transparent"`:'';
a.innerHTML=`${u.is_admin?`<a class="btn sm hide-md" href="#admin">Admin</a>`:''}${u.plan==='gratis'?`<a class="btn ye sm hide-md" href="#planos">${ic('crown')}Seja Premium</a>`:`<span class="pbadge pro hide-md">${esc(p.n)}</span>`}<a class="btn sm hide-md" href="#enviar">${ic('up')}Enviar</a><a class="av" href="#conta" aria-label="Minha conta"${av}>${initial(u.name)}</a>`}
$('#burger').onclick=()=>$('#nav').classList.toggle('open');
const goSearch=(q,f)=>{F.q=q||'';if(f!==undefined)F.fmt=f?[f]:[];if(location.hash==='#arquivos')render();else location.hash='arquivos'};
$('#hsearch').onsubmit=e=>{e.preventDefault();goSearch($('#hq').value,$('#hf').value)};
$('#msearch').onsubmit=e=>{e.preventDefault();goSearch($('#mq').value)};

/* ===== HOME ===== */
const PSDEMO=[[0,'flyer-culto-jovens.psd',['Título JOVENS','Data e horário','Selo PSD editável','Luz de fundo','Fundo']],[1,'natal-em-familia.psd',['Título NATAL','Faixa diagonal','Cantata 24/12','Brilho','Fundo']],[2,'reveillon-2027.psd',['Título 2027','Réveillon','Selo PSD editável','Brilho dourado','Fundo']],[3,'agenda-turne-verao.psd',['Título AGENDA','Turnê de verão','Moldura','Fundo']],[4,'mockup-camiseta.psd',['Sua arte aqui','Camiseta','Sombra','Fundo']]];
const TOOLSVG=['<path d="M5 3l14 8-6 2-2 6z"/>','<rect x="4" y="4" width="16" height="16" stroke-dasharray="3 2"/>','<path d="M6 3v13h13M3 6h13v13"/>','<path d="M4 20l6-6m3-9 6 6-7 7-6-6z"/>','<path d="M5 6V4h14v2M12 4v16M9 20h6"/>','<path d="M12 3l3 6-3 12-3-12zM12 13v2"/>','<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'];
const eye='<svg class="ey" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
function psLayers(d){const f=DEMO[d[0]],p=PAL[f.pal];return d[2].map((n,j)=>`<div class="ly${j===0?' on':''}">${eye}<b style="background:${j===0?'#3a4356':j===d[2].length-1?p[0]:p[j%2?1:3]}">${j===0?'T':''}</b><span>${esc(n)}</span></div>`).join('')}
let psI=0,psT=null;
function renderPS(){const d=PSDEMO[psI],box=$('#ps');if(!box)return;
box.innerHTML=`<div class="ptop"><span class="ico">Ps</span><span class="tab" id="pstab">${d[1]} @ 66,7% (RGB/8)</span></div><div class="tools">${TOOLSVG.map((t,i)=>`<span class="${i===1?'on':''}"><svg viewBox="0 0 24 24">${t}</svg></span>`).join('')}<div class="sw2"><i></i><i></i></div></div><div class="cv"><i class="gd"></i><i class="gd h"></i><div class="art" id="psart">${th(DEMO[d[0]],'4/5')}<i class="sl"></i></div><svg class="cur" viewBox="0 0 24 24"><path d="M5 3l14 8-6 2-2 6z" fill="#fff" stroke="#0b1220" stroke-width="1.4" stroke-linejoin="round"/></svg></div><div class="lay"><h5>Camadas <span class="mu">100%</span></h5><div id="psly">${psLayers(d)}</div><div class="pal"><span>Paleta PSD Brasil</span><div>${['#0fbf5c','#ffd21f','#0d2a8a','#31a8ff','#ffffff'].map(c=>`<i style="background:${c}"></i>`).join('')}</div></div></div><div class="pst"><span>66,67%</span><span>1080 × 1350 px · 72 ppi</span><span class="hide-md">RGB/8</span></div>`;
if(psT||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
psT=setInterval(()=>{const art=$('#psart');if(!art||!$('[data-view=inicio]').classList.contains('on')||document.hidden)return;art.classList.add('out');
 setTimeout(()=>{psI=(psI+1)%PSDEMO.length;const d=PSDEMO[psI];art.innerHTML=th(DEMO[d[0]],'4/5')+'<i class="sl"></i>';$('#pstab').textContent=`${d[1]} @ 66,7% (RGB/8)`;$('#psly').innerHTML=psLayers(d);art.classList.remove('out')},450)},3800)}
function renderHome(){
$('#trend').innerHTML=TREND.map(t=>`<a href="#arquivos" data-q="${t}">${t}</a>`).join('');
renderPS();
const feat=FILES.slice(0,12);
$('#home').innerHTML=`
<div class="sec"><div class="wrap"><div class="sh"><div><h2>Categorias</h2><p>Do flyer de culto ao mockup de embalagem: encontre o arquivo certo e edite no Photoshop.</p></div><a class="btn" href="#arquivos">Ver todos os arquivos ${ic('arrow')}</a></div>
<div class="cats">${CATS.map(c=>{const n=REAL?FILES.filter(f=>f.cat===c[0]).length:0;return `<a class="cat" href="#arquivos" data-cat="${esc(c[0])}">${th({big:c[0].split(' ')[0],sub:'',cat:c[0],fmt:'',pal:c[2],lay:c[3]===4?0:c[3],ra:''},'16/10')}<div class="n"><strong>${esc(c[0])}</strong><span>${REAL?nf(n)+' arquivos':'Em breve'}</span></div></a>`}).join('')}</div></div></div>
<div class="sec alt"><div class="wrap"><div class="sh"><div><h2>Em destaque</h2><p>Os arquivos mais baixados da equipe e da comunidade.</p></div><div class="chips" id="hchips">${['Todos','Grátis','Premium','Comunidade'].map((c,i)=>`<button class="chip${i?'':' on'}" data-hf="${i}">${c}</button>`).join('')}</div></div>${demoNote()}<div class="grid" id="hgrid">${feat.map(card).join('')}</div><div style="text-align:center;margin-top:10px"><a class="btn pri" href="#arquivos">Explorar todos os arquivos</a></div></div></div>
<div class="sec"><div class="wrap"><div class="sh"><div><h2>Envie seus PSDs para a comunidade</h2><p>Guarde seus arquivos no Drive e publique os melhores para outros designers baixarem.</p></div><a class="btn go" href="#enviar">${ic('up')}Enviar arquivos</a></div>
<div class="steps"><div class="st">${ic('up')}<h3>Envie para o seu Drive</h3><p>Arraste PSDs, PNGs, fontes e mockups. Seus arquivos ficam organizados e privados.</p></div><div class="st">${ic('users')}<h3>Publique na comunidade</h3><p>Escolha título, categoria e se o arquivo é grátis ou Premium. A equipe revisa antes de publicar.</p></div><div class="st">${ic('user')}<h3>Mostre seu perfil</h3><p>Foto, banner, bio e seus links de contato numa página com todos os arquivos que você publicou.</p></div></div></div></div>
<div class="sec alt"><div class="wrap band2"><div><span class="soonb">${ic('lock')}Em breve</span><h2 style="margin-top:14px">Agentes de IA e modelos de sites</h2><p class="mu" style="font-size:17px">Estamos preparando agentes que escrevem legendas, organizam briefings e criam paletas, e modelos de sites prontos para editar e entregar ao cliente.</p><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><a class="btn" href="#agentes">Agentes de IA</a><a class="btn" href="#sites">Modelos de sites</a></div></div><div class="bf" style="border-radius:16px;padding-bottom:10px"><div class="dots"><i></i><i></i><i></i></div>${siteThumb(SITES[2])}</div></div></div>
<div class="sec"><div class="wrap"><div class="sh"><div><h2>Escolha seu plano</h2><p>Comece grátis e faça upgrade quando precisar de mais downloads, créditos de IA e espaço no Drive.</p></div><a class="btn" href="#planos">Comparar planos</a></div>${plansHTML()}</div></div>
<div class="sec alt"><div class="wrap"><h2 style="margin-bottom:12px">Perguntas frequentes</h2><div class="faq">${FAQ.map(q=>`<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}</div></div></div>
<div class="sec"><div class="wrap"><div class="cta"><h2>Crie sua conta grátis e comece a baixar hoje</h2><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn go" href="#cadastrar">Criar conta grátis</a><a class="btn" href="#planos">Ver planos</a></div></div></div></div>`;
$('#hchips').onclick=e=>{const b=e.target.closest('[data-hf]');if(!b)return;$$('#hchips .chip').forEach(c=>c.classList.toggle('on',c===b));const k=+b.dataset.hf;const l=FILES.filter(f=>k===0||(k===1&&!f.pro)||(k===2&&f.pro)||(k===3&&f.com)).slice(0,12);$('#hgrid').innerHTML=l.length?l.map(card).join(''):'<div class="empty">Nada por aqui ainda.</div>'}}

/* ===== PLANOS ===== */
function plansHTML(){const u=U(),cur=u&&u.plan;
return `<div class="fbar"><div><h3>Grátis</h3><div class="mu" style="font-size:14px">R$ 0 para sempre</div></div><ul>${['3 downloads por dia (arquivos grátis)','20 créditos de IA por mês','Drive com 1 GB','Enviar arquivos para a comunidade','Com anúncios'].map(x=>`<li>${ic('check')}${x}</li>`).join('')}</ul>${cur==='gratis'?'<span class="pbadge">Seu plano atual</span>':u?'':'<a class="btn go" href="#cadastrar">Criar conta grátis</a>'}</div>
<div class="plans">${PLANS.map(p=>`<div class="pl${p.pop?' pop':''}">${p.pop?`<span class="pb">${ic('crown')}Mais popular</span>`:''}<h3>${p.n}</h3><div class="ds${p.or?' or':''}">${p.d}</div><div class="pr"><span class="rs">R$</span><b>${p.p}</b><span class="mo">/mês</span></div><div class="pd">Menos de <b>R$ ${p.dia}</b> por dia</div><button class="btn ${p.pop?'pri':''} w100" data-plan="${p.id}">${cur===p.id?'Plano atual':u?'Assinar '+p.n.replace('Premium ',''):'Entre ou cadastre-se'}</button><hr><h4>Inclui:</h4><ul>${p.f.map(x=>`<li>${ic('check')}${x}</li>`).join('')}</ul></div>`).join('')}</div>`}
function renderPlanos(){const rows=[['Downloads por dia','3*',10,20,40,'100 (equipe)'],['Créditos de IA por mês',20,200,400,600,'3.000'],['Drive','1 GB','5 GB','10 GB','20 GB','100 GB'],['Tamanho máximo por arquivo','100 MB','500 MB','1 GB','2 GB','5 GB'],['Arquivos Premium','—','✔','✔','✔','✔'],['Gestão de clientes','—','60','250','2.000','Sem limite'],['Projetos por mês','—','40','150','1.500','Sem limite'],['Orçamentos por mês','—','120','350','2.000','5.000'],['Marcas e personagens','—','30 e 40','100 e 150','300 e 500','1.000 e 1.000'],['Site sem anúncios','—','✔','✔','✔','✔'],['Acesso ao Academy','—','✔','✔','✔','✔'],['Equipe','—','—','—','—','Até 10 pessoas'],['Histórico da equipe','—','—','—','—','✔']];
$('[data-view=planos]').innerHTML=`<div class="wrap pg"><div class="ph"><div><h1>Planos PSD Brasil</h1><p>Todos os planos dão acesso a +2 milhões de arquivos. Escolha pelo volume de downloads, créditos de IA e espaço no Drive.</p></div></div>${plansHTML()}
<h2 style="font-size:28px;margin:56px 0 16px">Compare os planos</h2><div class="scroll"><table class="cmp"><thead><tr><th>Recurso</th><th>Grátis</th><th>Lite</th><th>Pro</th><th class="hl">Plus</th><th>Business</th></tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td${i===4?' class="hl"':''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="mu" style="font-size:13px">* No plano Grátis, só arquivos marcados como Grátis.</p>
<div class="faq" style="margin-top:40px">${FAQ.slice(0,5).map(q=>`<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}</div></div>`}
function choosePlan(id){const u=U();if(!u){setPending(id);location.hash='cadastrar';return}
const p=planOf(id);if(u.plan===id){location.hash='conta';return}
modal(`<h2 style="font-size:24px;padding-right:40px">Assinar ${p.n}</h2><div class="pr" style="margin:16px 0 4px"><span class="rs">R$</span><b>${p.p}</b><span class="mo">/mês</span></div><div class="pd">Menos de <b>R$ ${p.dia}</b> por dia · cancele quando quiser</div><ul style="padding-left:18px;color:#cdd6e6;font-size:15px">${p.f.slice(0,4).map(x=>`<li>${x}</li>`).join('')}</ul><div class="note ye">O pagamento por PIX e cartão está sendo integrado. ${CFG.contato?`Para assinar agora, fale com a equipe: <b>${esc(CFG.contato)}</b>.`:'Em breve você assina direto por aqui.'}</div><button class="btn w100" style="margin-top:16px" data-close>Entendi</button>`,1)}

/* ===== CATÁLOGO ===== */
const F={q:'',fmt:[],lic:'',src:'',cat:'',sort:'pop'};
function filtered(){const q=F.q.trim().toLowerCase();let l=FILES.filter(f=>(!q||(f.t+' '+f.cat+' '+f.big).toLowerCase().includes(q))&&(!F.fmt.length||F.fmt.includes(f.fmt))&&(!F.lic||(F.lic==='pro')===f.pro)&&(!F.src||(F.src==='comunidade')===f.com)&&(!F.cat||f.cat===F.cat));
return F.sort==='pop'?l.sort((a,b)=>b.dl-a.dl):F.sort==='new'?l.sort((a,b)=>a.date-b.date):l.sort((a,b)=>a.t.localeCompare(b.t))}
function renderArquivos(){const v=$('[data-view=arquivos]'),fm=['PSD','PNG','Vetor','Mockup','Fonte','Vídeo'],cnt=k=>FILES.filter(f=>f.fmt===k).length;
v.innerHTML=`<div class="wrap"><div class="cg"><aside class="side" id="side">
<div><h4>Formato</h4>${fm.map(k=>`<label class="opt"><input type="checkbox" data-fmt="${k}" ${F.fmt.includes(k)?'checked':''}>${k}<span class="c">${cnt(k)}</span></label>`).join('')}</div>
<div><h4>Licença</h4>${[['','Todas'],['free','Grátis'],['pro','Premium']].map(o=>`<label class="opt"><input type="radio" name="lic" value="${o[0]}" ${F.lic===o[0]?'checked':''}>${o[1]}</label>`).join('')}</div>
<div><h4>Quem enviou</h4>${[['','Todos'],['equipe','Equipe PSD Brasil'],['comunidade','Comunidade']].map(o=>`<label class="opt"><input type="radio" name="src" value="${o[0]}" ${F.src===o[0]?'checked':''}>${o[1]}</label>`).join('')}</div>
<div><h4>Categoria</h4><select class="sel w100" id="fcat"><option value="">Todas</option>${CATS.map(c=>`<option ${F.cat===c[0]?'selected':''}>${esc(c[0])}</option>`).join('')}</select></div>
<button class="btn sm" id="fclr">Limpar filtros</button></aside>
<div><div class="tb"><div><h1 style="font-size:30px;font-weight:900;font-stretch:115%">${F.q?`Resultados para “${esc(F.q)}”`:F.cat?esc(F.cat):'Todos os arquivos'}</h1><div class="mu" style="font-size:14px" id="fcount"></div></div><div style="display:flex;gap:8px"><button class="btn fbtn" id="fbtn">Filtros</button><select class="sel" id="fsort" aria-label="Ordenar"><option value="pop">Mais baixados</option><option value="new">Mais recentes</option><option value="az">A–Z</option></select></div></div>
${(!U()||U().plan==='gratis')?`<div class="ad"><div><small>Anúncio</small><div><b>Sua marca aqui</b> — anuncie para designers de todo o Brasil.</div></div><a class="btn ye sm" href="#planos">Remover anúncios com Premium</a></div>`:''}
${demoNote()}<div class="grid" id="fgrid"></div></div></div></div>`;
$('#fsort').value=F.sort;drawGrid()}
function drawGrid(){const l=filtered();$('#fcount').textContent=nf(l.length)+' arquivos';$('#fgrid').innerHTML=l.length?l.map(card).join(''):`<div class="empty">Nenhum arquivo encontrado. Tente outra busca ou limpe os filtros.</div>`}

/* ===== DETALHE + DOWNLOAD ===== */
function openFile(id){const f=FILES.find(x=>x.id===id)||DEMO.find(x=>x.id===id);if(!f)return;const u=U(),p=u&&planOf(u.plan),fav=S.favs.includes(id),lim=S.usage?.daily_downloads??p?.dl;
let act,note='';
if(!u){act=`<a class="btn go w100" href="#cadastrar" data-close>Cadastre-se grátis para baixar</a>`;note=`<div class="lim">Já tem conta? <a class="lnk" href="#entrar" data-close>Entrar</a></div>`}
else if(f.demo){act=`<button class="btn w100" disabled>Arquivo de exemplo</button>`;note=`<div class="note">Este cartão é só um exemplo. Os arquivos reais aparecem no catálogo assim que forem publicados.</div>`}
else if(f.pro&&!S.usage?.premium_access&&f.author_id!==u.id){act=`<button class="btn ye w100" data-goplans>${ic('crown')}Assine para baixar — a partir de R$ 34,90</button>`;note=`<div class="note">Este é um arquivo Premium. No plano Grátis você baixa só arquivos marcados como Grátis.</div>`}
else{const left=lim-dlUsed(),again=S.got.includes(id);act=(left>0||again)?`<button class="btn pri w100" data-dl="${esc(id)}">${ic('dl')}Baixar arquivo</button>`:`<button class="btn w100" disabled>Limite diário atingido</button>`;note=`<div class="lim">${Math.max(0,left)} de ${lim} downloads restantes hoje${again?' · baixar de novo em 24h não conta':''}</div>`}
modal(`<div class="dg"><div class="pv">${th(f)}</div><div class="inf"><div style="display:flex;gap:8px;flex-wrap:wrap">${lic(f)}<span class="tag fmt">${esc(f.fmt)}</span></div><h2 style="margin-top:12px">${esc(f.t)}</h2>
<dl class="kv"><dt>Enviado por</dt><dd>${autor(f)}</dd><dt>Categoria</dt><dd>${esc(f.cat)}</dd><dt>Formato</dt><dd>${f.fmt==='PSD'?'Photoshop (.psd) com camadas':f.fmt==='Vídeo'?'Template de vídeo':esc(f.fmt)}</dd><dt>Tamanho</dt><dd>${String(f.size).replace('.',',')} MB</dd><dt>Downloads</dt><dd>${nf(f.dl)}</dd><dt>Licença</dt><dd>Uso pessoal e comercial</dd></dl>
${act}${note}<button class="btn gh w100" style="margin-top:10px" data-fav="${esc(id)}">${ic('heart')}${fav?'Remover dos favoritos':'Salvar nos favoritos'}</button></div></div>`)}
async function doDownload(id){const f=FILES.find(x=>x.id===id);const b=$('[data-dl]');if(b){b.disabled=true;b.textContent='Preparando…'}
 const {data,error}=await sb.rpc('register_download',{p_file:id});
 if(error){toast(ERR[errCode(error)]||'Não foi possível baixar agora. Tente de novo.');openFile(id);return}
 const {data:s,error:e2}=await sb.storage.from(data.bucket).createSignedUrl(data.path,300,{download:true});
 if(e2||!s){toast('Não foi possível gerar o link do arquivo. Tente de novo.');openFile(id);return}
 if(S.usage)S.usage.downloads_today=S.usage.daily_downloads-data.remaining;
 if(!S.got.includes(id)){S.got.unshift(id);if(f)f.dl++}
 location.href=s.signedUrl;toast('Download iniciado');openFile(id)}
async function toggleFav(id){if(!U()){close();location.hash='entrar';return}
 if(id.startsWith('a')&&DEMO.some(x=>x.id===id)){toast('Arquivos de exemplo não podem ser salvos.');return}
 const on=S.favs.includes(id);
 const {error}=on?await sb.from('favorites').delete().eq('file_id',id).eq('user_id',U().id):await sb.from('favorites').insert({file_id:id});
 if(error){toast('Não foi possível salvar agora.');return}
 on?S.favs.splice(S.favs.indexOf(id),1):S.favs.unshift(id);toast(on?'Removido dos favoritos':'Salvo nos favoritos');openFile(id)}

/* ===== AUTH ===== */
const googleIco=`<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.2-.1-2.3-.4-3.5z"/></svg>`;
const gBtn=t=>CFG.google?`<button type="button" class="btn w100" data-google>${googleIco}${t}</button><div class="orc">ou com e-mail</div>`:'';
function authSide(t){return `<div class="ab"><div><img src="img/logo.webp" alt="PSD Brasil" width="560" height="180"><h2>${t}</h2><ul><li>${ic('check')}+2 milhões de arquivos para baixar</li><li>${ic('check')}Agentes de IA para designers</li><li>${ic('check')}Drive para guardar e enviar seus PSDs</li></ul></div><div class="mini">${DEMO.slice(0,4).map(f=>th(f,'4/5')).join('')}</div></div>`}
function renderEntrar(){$('[data-view=entrar]').innerHTML=`<div class="auth">${authSide('Bem-vindo de volta')}<div class="af"><form class="fc" id="flogin" novalidate><h1>Entrar</h1><p class="s">Ainda não tem conta? <a class="lnk" href="#cadastrar">Cadastre-se grátis</a></p>
${gBtn('Continuar com Google')}
<div class="fl"><label for="le">E-mail</label><input class="in" id="le" type="email" autocomplete="email" placeholder="voce@email.com"></div>
<div class="fl"><label for="lp">Senha</label><input class="in" id="lp" type="password" autocomplete="current-password" placeholder="Sua senha"></div>
<div style="text-align:right;margin:-4px 0 6px"><a class="lnk" href="#entrar" id="forgot" style="font-size:14px">Esqueci minha senha</a></div>
<div class="err" id="lerr" role="alert"></div><button class="btn pri w100" id="lbtn">Entrar</button></form></div></div>`}
function renderCadastrar(){const pend=S.pending&&planOf(S.pending);$('[data-view=cadastrar]').innerHTML=`<div class="auth">${authSide('Crie sua conta grátis')}<div class="af"><form class="fc" id="fsign" novalidate><h1>Criar conta</h1><p class="s">Já tem conta? <a class="lnk" href="#entrar">Entrar</a></p>
${pend?`<div class="note ye" style="margin:-8px 0 16px">Depois do cadastro você continua para o <b>${pend.n}</b>.</div>`:''}
${gBtn('Cadastrar com Google')}
<div class="fl"><label for="sn">Nome</label><input class="in" id="sn" autocomplete="name" placeholder="Seu nome"></div>
<div class="fl"><label for="se">E-mail</label><input class="in" id="se" type="email" autocomplete="email" placeholder="voce@email.com"></div>
<div class="fl"><label for="sp">Senha</label><input class="in" id="sp" type="password" autocomplete="new-password" placeholder="Mínimo de 8 caracteres"></div>
<div class="fl"><label for="sr">Você é</label><select class="in" id="sr"><option>Designer</option><option>Social media</option><option>Agência ou estúdio</option><option>Igreja ou ministério</option><option>Estudante</option></select></div>
<label class="chk"><input type="checkbox" id="st">Li e aceito os Termos de uso e a Política de privacidade</label>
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
let DT='up';
function renderDrive(){const v=$('[data-view=drive]'),u=U();
if(!u){v.innerHTML=`<div class="wrap pg"><div class="gate">${ic('lock')}<h2>Meu Drive</h2><p>Entre ou crie sua conta grátis para guardar arquivos, enviar PSDs para a comunidade e ver seus downloads.</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px"><a class="btn go" href="#cadastrar">Criar conta grátis</a><a class="btn" href="#entrar">Entrar</a></div></div></div>`;return}
const us=S.usage||{drive_used:0,drive_bytes:1073741824,daily_downloads:3,ai_credits:20,max_file_bytes:104857600},p=planOf(u.plan),used=us.drive_used,cap=us.drive_bytes,maxf=Math.min(us.max_file_bytes,MAXUP);
const list=DT==='up'?S.drive:DT==='dl'?S.got.map(id=>FILES.find(f=>f.id===id)).filter(Boolean):S.favs.map(id=>FILES.find(f=>f.id===id)).filter(Boolean);
v.innerHTML=`<div class="wrap pg"><div class="ph"><div><h1>Meu Drive</h1><p>Olá, ${esc(u.name.split(' ')[0])}. Guarde seus arquivos e publique os melhores na comunidade.</p></div><span class="pbadge${u.plan==='gratis'?'':' pro'}">${esc(p.n)}</span></div>
<div class="qt"><div class="qc"><span>Espaço usado</span><b>${fsz(used)} <small class="mu" style="font-size:15px">de ${fsz(cap)}</small></b><div class="bar"><i style="width:${Math.min(100,used/cap*100).toFixed(1)}%"></i></div></div><div class="qc"><span>Downloads hoje</span><b>${dlUsed()} <small class="mu" style="font-size:15px">de ${us.daily_downloads}</small></b><div class="bar"><i style="width:${Math.min(100,dlUsed()/us.daily_downloads*100)}%"></i></div></div><div class="qc"><span>Créditos de IA</span><b>${nf(u.credits)} <small class="mu" style="font-size:15px">de ${nf(us.ai_credits)}</small></b><div class="bar"><i style="width:${Math.min(100,u.credits/us.ai_credits*100)}%"></i></div></div></div>
<div class="dz" id="dz" style="display:flex;align-items:center;justify-content:space-between;gap:16px;text-align:left;flex-wrap:wrap;padding:22px 24px"><div><b style="margin:0 0 4px">Enviar novos arquivos</b><span class="mu">Arraste aqui ou abra a página de envio · até ${fsz(maxf)} por arquivo</span></div><a class="btn pri" href="#enviar">${ic('up')}Enviar arquivos</a></div>
<div class="tabs" role="tablist">${[['up','Meus uploads',S.drive.length],['dl','Baixados',S.got.length],['fav','Favoritos',S.favs.length]].map(t=>`<button role="tab" class="${DT===t[0]?'on':''}" data-dt="${t[0]}">${t[1]} (${t[2]})</button>`).join('')}</div>
${DT==='up'?`<div class="fl2">${list.length?list.map(f=>`<div class="fr2"><div class="tn" ${f.th?`style="background-image:url('${esc(f.th)}')"`:''}>${f.th?'':esc(f.ext||'')}</div><div><b>${esc(f.name)}</b><small>${fsz(f.size_bytes)} · ${new Date(f.created_at).toLocaleDateString('pt-BR')}<span class="stt${f.file_id?' an':''}">${f.file_id?'Enviado para a comunidade':'Privado'}</span></small></div><div class="ac"><button class="btn sm" data-get="${f.id}" aria-label="Baixar ${esc(f.name)}">${ic('dl')}</button>${f.file_id?'':`<button class="btn sm" data-pub="${f.id}">${ic('users')}Publicar</button>`}<button class="btn sm gh" data-del="${f.id}" aria-label="Excluir ${esc(f.name)}">${ic('trash')}</button></div></div>`).join(''):`<div class="empty">Nenhum arquivo ainda. Envie seu primeiro PSD acima.</div>`}</div>`
:list.length?`<div class="grid">${list.map(card).join('')}</div>`:`<div class="empty">${DT==='dl'?'Você ainda não baixou arquivos.':'Você ainda não salvou favoritos.'} <a class="lnk" href="#arquivos">Explorar arquivos</a></div>`}</div>`;
const dz=$('#dz');['dragenter','dragover'].forEach(x=>dz.addEventListener(x,e=>{e.preventDefault();dz.classList.add('hv')}));['dragleave','drop'].forEach(x=>dz.addEventListener(x,e=>{e.preventDefault();dz.classList.remove('hv')}));dz.addEventListener('drop',e=>addQueue(e.dataTransfer.files))}
async function shrink(blob,w=320){try{const b=await createImageBitmap(blob),h=Math.round(b.height*w/b.width),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(b,0,0,w,h);return await new Promise(r=>c.toBlob(r,'image/jpeg',.8))}catch(e){return null}}
async function psdThumb(file,w){try{const buf=await file.slice(0,Math.min(file.size,16e6)).arrayBuffer(),v=new DataView(buf);if(v.getUint32(0)!==0x38425053)return null;let o=26;o+=4+v.getUint32(o);const end=o+4+v.getUint32(o);o+=4;
while(o+12<end&&o+12<buf.byteLength){if(v.getUint32(o)!==0x3842494D)return null;const id=v.getUint16(o+4);o+=6;let nl=1+v.getUint8(o);if(nl%2)nl++;o+=nl;const sz=v.getUint32(o);o+=4;if(id===1036)return await shrink(new Blob([buf.slice(o+28,o+sz)],{type:'image/jpeg'}),w);o+=sz+(sz%2)}}catch(e){}return null}
async function makeThumb(f,w){const ext=(f.name.split('.').pop()||'').toUpperCase();if(/^image\/(png|jpe?g|webp|gif)$/.test(f.type))return shrink(f,w);if(ext==='PSD')return psdThumb(f,w);return null}
async function getDrive(id){const f=S.drive.find(x=>x.id===id);if(!f)return;const {data,error}=await sb.storage.from('drive').createSignedUrl(f.storage_path,300,{download:f.name});if(error){toast('Não foi possível gerar o link.');return}location.href=data.signedUrl}
function pubForm(id){const f=S.drive.find(x=>x.id===id);if(!f)return;const fmt=FMT_EXT[(f.ext||'').toUpperCase()]||'PSD';
modal(`<h2 style="font-size:24px;padding-right:40px">Publicar na comunidade</h2><p class="mu" style="font-size:15px">${esc(f.name)}</p><form id="pubf" data-id="${f.id}"><div class="fl"><label for="pt">Título</label><input class="in" id="pt" maxlength="140" value="${esc(f.name.replace(/\.[^.]+$/,'').replace(/[-_]+/g,' '))}"></div><div class="fl"><label for="pc">Categoria</label><select class="in" id="pc">${CATS.map(c=>`<option>${esc(c[0])}</option>`).join('')}</select></div><div class="fl"><label for="pf">Formato</label><select class="in" id="pf">${['PSD','PNG','Vetor','Mockup','Fonte','Vídeo'].map(x=>`<option${x===fmt?' selected':''}>${x}</option>`).join('')}</select></div><div class="fl"><label for="pl">Licença</label><select class="in" id="pl"><option value="0">Grátis para todos</option><option value="1">Só para assinantes Premium</option></select></div><label class="chk"><input type="checkbox" id="pa">Confirmo que o arquivo é meu e que tenho direito de publicá-lo</label><div class="err" id="perr" role="alert"></div><button class="btn go w100">Enviar para revisão</button></form>`,1)}
async function doPublish(id){const it=S.drive.find(x=>x.id===id);if(!it)return;if(!$('#pa').checked){$('#perr').textContent='Confirme que o arquivo é seu para publicar.';return}
 const title=$('#pt').value.trim();if(title.length<2){$('#perr').textContent='Dê um título ao arquivo.';return}
 const {data:fr,error}=await sb.from('files').insert({title,category:$('#pc').value,format:$('#pf').value,is_premium:$('#pl').value==='1',source:'comunidade',author_id:U().id,status:'em_analise',bucket:'drive',storage_path:it.storage_path,preview_path:it.thumb_path,size_bytes:it.size_bytes}).select('id').single();
 if(error){$('#perr').textContent='Não foi possível enviar agora. Tente de novo.';return}
 await sb.from('drive_items').update({file_id:fr.id}).eq('id',it.id);it.file_id=fr.id;close();renderDrive();toast('Enviado para revisão da equipe')}
function confirmDel(id){const f=S.drive.find(x=>x.id===id);if(!f)return;modal(`<h2 style="font-size:22px;padding-right:40px">Excluir arquivo?</h2><p class="mu">${esc(f.name)} será apagado do seu Drive${f.file_id?' e removido da comunidade':''}. Não dá para desfazer.</p><div style="display:flex;gap:10px;margin-top:16px"><button class="btn" data-close>Cancelar</button><button class="btn" style="background:var(--rd);border:0;color:#fff" data-dodel="${f.id}">Excluir</button></div>`,1)}
async function doDelete(id){const f=S.drive.find(x=>x.id===id);if(!f)return;
 if(f.file_id)await sb.from('files').delete().eq('id',f.file_id);
 const {error}=await sb.storage.from('drive').remove([f.storage_path]);
 if(error){toast('Não foi possível excluir agora.');return}
 if(f.thumb_path)await sb.storage.from('previas').remove([f.thumb_path]);
 await sb.from('drive_items').delete().eq('id',id);
 S.drive=S.drive.filter(x=>x.id!==id);if(S.usage)S.usage.drive_used=Math.max(0,S.usage.drive_used-f.size_bytes);close();renderDrive();toast('Arquivo excluído')}

/* ===== ENVIAR ===== */
const Q=[];let upBusy=false;
const FMTS=['PSD','PNG','Vetor','Mockup','Fonte','Vídeo'];
const usageOr=()=>S.usage||{drive_used:0,drive_bytes:1073741824,daily_downloads:3,ai_credits:20,max_file_bytes:104857600};
function addQueue(fs){for(const f of fs){const ext=(f.name.split('.').pop()||'').toUpperCase().slice(0,5);
 const q={id:uid(),file:f,ext,title:f.name.replace(/\.[^.]+$/,'').replace(/[-_]+/g,' ').trim().slice(0,140),cat:CATS[0][0],fmt:FMT_EXT[ext]||'PSD',pro:false,pub:false,st:'pronto',pct:0,msg:''};
 Q.push(q);makeThumb(f,480).then(b=>{if(!b)return;q.thumb=b;q.turl=URL.createObjectURL(b);const t=document.querySelector(`[data-qt="${q.id}"]`);if(t){t.style.backgroundImage=`url('${q.turl}')`;t.textContent=''}})}
 if(location.hash==='#enviar')renderEnviar();else location.hash='enviar'}
function qItem(q,maxf){const big=q.file.size>maxf,dis=q.st!=='pronto'?'disabled':'',sel=(arr,cur)=>arr.map(x=>`<option${x===cur?' selected':''}>${esc(x)}</option>`).join('');
return `<div class="qi${q.pub?' pb':''}${q.st==='ok'?' ok':(q.st==='erro'||big)?' er':''}" data-qi="${q.id}"><div class="tn" data-qt="${q.id}" ${q.turl?`style="background-image:url('${q.turl}')"`:''}>${q.turl?'':esc(q.ext||'?')}</div><div>
<div class="top"><div class="nm">${esc(q.file.name)}<small>${fsz(q.file.size)} · ${esc(q.ext||'arquivo')}</small></div>${q.st==='pronto'?`<button class="btn sm gh" data-qx="${q.id}" aria-label="Tirar ${esc(q.file.name)} da lista">${ic('x')}</button>`:''}</div>
<label class="tg2"><input type="checkbox" class="sw" data-qf="pub" data-q="${q.id}" ${q.pub?'checked':''} ${dis}>Publicar na comunidade (a equipe revisa antes)</label>
<div class="fx" style="margin-top:12px"><input class="in t" data-qf="title" data-q="${q.id}" maxlength="140" value="${esc(q.title)}" aria-label="Título" placeholder="Título do arquivo" ${dis}><select class="in" data-qf="cat" data-q="${q.id}" aria-label="Categoria" ${dis}>${sel(CATS.map(c=>c[0]),q.cat)}</select><select class="in" data-qf="fmt" data-q="${q.id}" aria-label="Formato" ${dis}>${sel(FMTS,q.fmt)}</select><select class="in" data-qf="pro" data-q="${q.id}" aria-label="Licença" ${dis}><option value="0"${q.pro?'':' selected'}>Grátis</option><option value="1"${q.pro?' selected':''}>Premium</option></select></div>
<div class="pg2"><i data-qp="${q.id}" style="width:${(q.pct*100).toFixed(1)}%"></i></div><div class="qs" data-qs="${q.id}">${big?`Maior que ${fsz(maxf)}, o limite por arquivo`:esc(q.msg||'Pronto para enviar · vai para o seu Drive')}</div></div></div>`}
function renderEnviar(){const v=$('[data-view=enviar]'),u=U();
if(!u){v.innerHTML=`<div class="wrap pg"><div class="gate">${ic('up')}<h2>Enviar arquivos</h2><p>Entre ou crie sua conta grátis para enviar PSDs, guardar no seu Drive e publicar na comunidade.</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px"><a class="btn go" href="#cadastrar">Criar conta grátis</a><a class="btn" href="#entrar">Entrar</a></div></div></div>`;return}
const us=usageOr(),maxf=Math.min(us.max_file_bytes,MAXUP),free=Math.max(0,us.drive_bytes-us.drive_used),pend=Q.filter(q=>q.st==='pronto'&&q.file.size<=maxf);
v.innerHTML=`<div class="wrap pg"><div class="ph"><div><h1>Enviar arquivos</h1><p>Tudo vai para o seu Drive. Ligue "Publicar na comunidade" nos arquivos que outros designers podem baixar.</p></div><a class="btn" href="#drive">${ic('folder')}Meu Drive</a></div>
<div class="up-g"><div><label class="dz big" id="dz2" for="fin2">${ic('up')}<b>Arraste seus arquivos aqui</b><span class="mu">ou clique para escolher do computador · até ${fsz(maxf)} por arquivo</span><div class="fmts">${['PSD','PSB','PNG','JPG','AI','SVG','TTF','OTF','MP4','AEP'].map(x=>`<span class="tag fmt">${x}</span>`).join('')}</div><input type="file" id="fin2" multiple hidden></label>
<div class="ql" id="ql">${Q.map(q=>qItem(q,maxf)).join('')}</div>
${Q.length?`<div style="display:flex;gap:10px;justify-content:flex-end;margin-top:16px;flex-wrap:wrap"><button class="btn gh" id="qclr" ${upBusy?'disabled':''}>Limpar lista</button><button class="btn pri" id="qgo" ${upBusy||!pend.length?'disabled':''}>${ic('up')}${upBusy?'Enviando…':pend.length?`Enviar ${pend.length} arquivo${pend.length===1?'':'s'}`:'Nada para enviar'}</button></div>`:''}</div>
<aside class="side2"><div class="qc"><span>Espaço livre no Drive</span><b>${fsz(free)}</b><div class="bar"><i style="width:${Math.min(100,us.drive_used/us.drive_bytes*100).toFixed(1)}%"></i></div><div class="hint">${fsz(us.drive_used)} de ${fsz(us.drive_bytes)} usados · ${esc(planOf(u.plan).n)}</div></div>
<div class="qc"><span>Limite por arquivo</span><b>${fsz(maxf)}</b>${MAXUP<us.max_file_bytes?'<div class="hint">Limite atual do servidor.</div>':''}</div>
<div class="qc"><span>Antes de publicar</span><ul class="tips"><li>${ic('check')}Publique só arquivos seus ou que você tem direito de distribuir</li><li>${ic('check')}PSDs com miniatura salva ganham prévia automática</li><li>${ic('check')}Títulos claros ajudam quem busca</li></ul></div></aside></div></div>`;
const dz=$('#dz2');['dragenter','dragover'].forEach(x=>dz.addEventListener(x,e=>{e.preventDefault();dz.classList.add('hv')}));['dragleave','drop'].forEach(x=>dz.addEventListener(x,e=>{e.preventDefault();dz.classList.remove('hv')}));dz.addEventListener('drop',e=>{if(!upBusy)addQueue(e.dataTransfer.files)})}
function setQ(q,st,msg){q.st=st;q.msg=msg;const el=document.querySelector(`[data-qi="${q.id}"]`);if(!el)return;el.classList.toggle('ok',st==='ok');el.classList.toggle('er',st==='erro');const s=el.querySelector('.qs');if(s)s.textContent=msg}
async function xhrUpload(bucket,path,file,onp){const {data:{session}}=await sb.auth.getSession();if(!session)throw new Error('login');
 return new Promise((res,rej)=>{const x=new XMLHttpRequest();x.open('POST',`${CFG.supabaseUrl}/storage/v1/object/${bucket}/${path.split('/').map(encodeURIComponent).join('/')}`);
 x.setRequestHeader('Authorization','Bearer '+session.access_token);x.setRequestHeader('apikey',CFG.supabaseAnonKey);x.setRequestHeader('x-upsert','false');x.setRequestHeader('Content-Type',file.type||'application/octet-stream');
 x.upload.onprogress=e=>{if(e.lengthComputable)onp(e.loaded/e.total)};x.onload=()=>x.status<300?res():rej(new Error(x.status+' '+x.responseText));x.onerror=()=>rej(new Error('rede'));x.send(file)})}
async function runQueue(){const u=U(),us=S.usage;if(!u||!us||upBusy)return;const maxf=Math.min(us.max_file_bytes,MAXUP);upBusy=true;renderEnviar();let ok=0;
for(const q of Q){if(q.st!=='pronto'||q.file.size>maxf)continue;
 if(q.pub&&q.title.trim().length<2){setQ(q,'erro','Dê um título para publicar na comunidade');q.st='pronto';continue}
 if(us.drive_used+q.file.size>us.drive_bytes){setQ(q,'erro','Sem espaço no Drive do seu plano');continue}
 setQ(q,'enviando','Enviando… 0%');const path=`${u.id}/${uid()}-${safeName(q.file.name)}`;
 try{await xhrUpload('drive',path,q.file,p=>{q.pct=p;const b=document.querySelector(`[data-qp="${q.id}"]`);if(b)b.style.width=(p*100).toFixed(1)+'%';const s=document.querySelector(`[data-qs="${q.id}"]`);if(s)s.textContent=`Enviando… ${Math.round(p*100)}%`})}
 catch(e){const m=String(e.message);setQ(q,'erro',/^413|size|exceed/i.test(m)?'Arquivo maior do que o servidor aceita':'Falha no envio. Tente de novo.');continue}
 let thumb=null;if(q.thumb){thumb=`${u.id}/${uid()}.jpg`;const {error}=await sb.storage.from('previas').upload(thumb,q.thumb,{contentType:'image/jpeg'});if(error)thumb=null}
 const {data:row,error:e2}=await sb.from('drive_items').insert({name:q.file.name,size_bytes:q.file.size,ext:q.ext,storage_path:path,thumb_path:thumb}).select().single();
 if(e2){setQ(q,'erro','Enviado, mas não registrado. Tente de novo.');continue}
 let msg='Salvo no seu Drive';
 if(q.pub){const {data:fr,error:e3}=await sb.from('files').insert({title:q.title.trim(),category:q.cat,format:q.fmt,is_premium:q.pro,source:'comunidade',author_id:u.id,status:'em_analise',bucket:'drive',storage_path:path,preview_path:thumb,size_bytes:q.file.size}).select('id').single();
  if(!e3){await sb.from('drive_items').update({file_id:fr.id}).eq('id',row.id);row.file_id=fr.id;msg='Salvo no seu Drive · enviado para revisão da comunidade'}else msg='Salvo no seu Drive · não deu para enviar à comunidade agora'}
 S.drive.unshift({...row,th:pubUrl(thumb)});us.drive_used+=q.file.size;q.pct=1;setQ(q,'ok',msg);ok++}
upBusy=false;renderEnviar();if(ok)toast(`${ok} arquivo${ok>1?'s':''} enviado${ok>1?'s':''}`)}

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
function pfHeader(p){const av=p.avatar_path?` style="background-image:url('${esc(pubPerfil(p.avatar_path))}');color:transparent"`:'',bn=p.banner_path?` style="background-image:url('${esc(pubPerfil(p.banner_path))}')"`:'';
return `<div class="pf-ban${p.banner_path?'':' vz'}"${bn}></div><div class="pf-top"><div class="pf-av"${av}>${initial(p.name)}</div><div class="pf-nm"><h1>${esc(p.name||'Seu nome')}</h1>${p.handle?`<div class="h">@${esc(p.handle)}</div>`:''}</div></div>
<div class="pf-meta" style="margin-top:14px">${p.role?`<span>${esc(p.role)}</span>`:''}${p.location?`<span>${esc(p.location)}</span>`:''}</div>${p.bio?`<p class="pf-bio">${esc(p.bio)}</p>`:''}<div class="pf-links">${linksHTML(p.links)}</div>`}
let CT='perfil',PF=null;
function renderConta(){const v=$('[data-view=conta]'),u=U();if(!u){location.hash='entrar';return}const p=planOf(u.plan),us=usageOr();
v.innerHTML=`<div class="wrap pg"><div class="ph"><div><h1>Minha conta</h1><p>${esc(u.email)}</p></div><div style="display:flex;gap:8px;flex-wrap:wrap">${u.handle?`<a class="btn" href="#@${esc(u.handle)}">${ic('user')}Ver meu perfil público</a>`:''}<button class="btn gh" id="logout">Sair</button></div></div>
<div class="tabs" role="tablist">${[['perfil','Perfil'],['plano','Plano e uso'],['seguranca','Segurança']].map(t=>`<button role="tab" class="${CT===t[0]?'on':''}" data-ct="${t[0]}">${t[1]}</button>`).join('')}</div><div id="ctc"></div></div>`;
const c=$('#ctc');
if(CT==='plano'){c.innerHTML=`<div class="qc" style="padding:24px"><span>Plano atual</span><b style="font-size:30px">${esc(p.n)}</b><p class="mu" style="margin:0 0 16px">${u.plan==='gratis'?'Arquivos grátis, 3 downloads por dia e 20 créditos de IA por mês.':`R$ ${p.p}/mês · ${p.dl} downloads por dia · ${nf(p.ia)} créditos de IA · Drive de ${p.gb} GB`}</p><a class="btn ${u.plan==='gratis'?'ye':''}" href="#planos">${u.plan==='gratis'?'Seja Premium':'Mudar de plano'}</a></div>
<div class="qt" style="margin-top:14px"><div class="qc"><span>Downloads hoje</span><b>${dlUsed()} <small class="mu" style="font-size:15px">de ${us.daily_downloads}</small></b><div class="bar"><i style="width:${Math.min(100,dlUsed()/us.daily_downloads*100)}%"></i></div></div><div class="qc"><span>Drive</span><b>${fsz(us.drive_used)} <small class="mu" style="font-size:15px">de ${fsz(us.drive_bytes)}</small></b><div class="bar"><i style="width:${Math.min(100,us.drive_used/us.drive_bytes*100).toFixed(1)}%"></i></div></div><div class="qc"><span>Créditos de IA</span><b>${nf(u.credits)} <small class="mu" style="font-size:15px">de ${nf(us.ai_credits)}</small></b><div class="bar"><i style="width:${Math.min(100,u.credits/us.ai_credits*100)}%"></i></div></div></div>
<div class="qc" style="margin-top:14px"><span>Membro desde</span><b style="font-size:18px">${esc(new Date(u.created_at).toLocaleDateString('pt-BR',{month:'long',year:'numeric'}))}</b></div>`;return}
if(CT==='seguranca'){c.innerHTML=`<form class="wsp" id="fpass" novalidate style="max-width:520px"><h3>Trocar senha</h3><div class="fl" style="margin-top:12px"><label for="np2">Nova senha</label><input class="in" id="np2" type="password" autocomplete="new-password" placeholder="Mínimo de 8 caracteres"></div><div class="err" id="pserr" role="alert"></div><button class="btn pri">Salvar nova senha</button></form>`;return}
PF=PF||{name:u.name||'',handle:u.handle||'',role:u.role||'',bio:u.bio||'',location:u.location||'',avatar_path:u.avatar_path||null,banner_path:u.banner_path||null,links:{...(u.links||{})}};
c.innerHTML=`<div class="ac-g"><form class="wsp" id="fprof" novalidate>
<label class="ban-ed" for="fban" id="banEd">+ Adicionar banner · 1600 × 500 px</label><input type="file" id="fban" accept="image/png,image/jpeg,image/webp" hidden>
<div class="av-row"><label class="av-ed" for="fav" id="avEd">+ Foto</label><input type="file" id="fav" accept="image/png,image/jpeg,image/webp" hidden><div class="hint" style="margin-top:40px">Clique no banner ou na foto para trocar.<br>JPG, PNG ou WebP.</div></div>
<div class="lnk-g"><div class="fl"><label for="pn">Nome</label><input class="in" id="pn" maxlength="80"></div><div class="fl"><label for="ph2">Seu @ na comunidade</label><input class="in" id="ph2" maxlength="30" placeholder="ex.: ana.criativa"></div><div class="fl"><label for="prl">O que você faz</label><input class="in" id="prl" maxlength="60" placeholder="Designer gráfico, motion designer…"></div><div class="fl"><label for="ploc">Cidade</label><input class="in" id="ploc" maxlength="80" placeholder="Ex.: Curitiba, PR"></div></div>
<div class="fl"><label for="pbio">Bio</label><textarea class="in" id="pbio" maxlength="400" placeholder="Conte o que você cria, para quem e como trabalhar com você."></textarea><div class="hint"><span id="bioc">0</span>/400</div></div>
<h3 style="font-size:18px;margin:20px 0 10px">Links de contato</h3><div class="lnk-g">${LINKS.map(l=>`<label class="lnk-f">${l.ic}<input data-lk="${l.k}" maxlength="200" placeholder="${l.n}: ${l.ph}" aria-label="${l.n}"></label>`).join('')}</div>
<div class="err" id="prerr" role="alert" style="margin-top:12px"></div><button class="btn pri" id="psave">Salvar perfil</button></form>
<div class="prev"><div class="mu" style="font-size:13px;margin-bottom:8px">Prévia do seu perfil público</div><div id="pfprev"></div></div></div>`;
$('#pn').value=PF.name;$('#ph2').value=PF.handle;$('#prl').value=PF.role;$('#ploc').value=PF.location;$('#pbio').value=PF.bio;$('#bioc').textContent=PF.bio.length;
$$('[data-lk]').forEach(i=>i.value=PF.links[i.dataset.lk]||'');paintEditors();drawPrev()}
function paintEditors(){const b=$('#banEd'),a=$('#avEd');if(b){b.style.backgroundImage=PF.banner_path?`url('${pubPerfil(PF.banner_path)}')`:'';b.textContent=PF.banner_path?'':'+ Adicionar banner · 1600 × 500 px'}if(a){a.style.backgroundImage=PF.avatar_path?`url('${pubPerfil(PF.avatar_path)}')`:'';a.textContent=PF.avatar_path?'':'+ Foto'}}
function readPF(){PF.name=$('#pn').value;PF.handle=$('#ph2').value.trim().replace(/^@/,'').toLowerCase();PF.role=$('#prl').value;PF.location=$('#ploc').value;PF.bio=$('#pbio').value;PF.links={};$$('[data-lk]').forEach(i=>{const v=i.value.trim();if(v)PF.links[i.dataset.lk]=v})}
function drawPrev(){const p=$('#pfprev');if(p)p.innerHTML=pfHeader(PF)}
async function cropTo(file,w,h){const b=await createImageBitmap(file),r=Math.max(w/b.width,h/b.height),sw=w/r,sh=h/r,c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(b,(b.width-sw)/2,(b.height-sh)/2,sw,sh,0,0,w,h);return new Promise(res=>c.toBlob(res,'image/jpeg',.86))}
async function upPerfil(file,kind){if(!file)return;if(!/^image\/(png|jpe?g|webp)$/.test(file.type))return toast('Escolha uma imagem JPG, PNG ou WebP.');
 toast('Preparando imagem…');let blob;try{blob=kind==='banner'?await cropTo(file,1600,500):await cropTo(file,400,400)}catch(e){return toast('Não foi possível ler essa imagem.')}
 const path=`${U().id}/${kind}-${Date.now()}.jpg`,{error}=await sb.storage.from('perfis').upload(path,blob,{contentType:'image/jpeg'});
 if(error)return toast('Não foi possível enviar a imagem.');PF[kind+'_path']=path;paintEditors();drawPrev();toast('Imagem pronta. Clique em Salvar perfil.')}
async function saveProfile(){readPF();const er=$('#prerr');er.textContent='';
 if(PF.name.trim().length<2)return er.textContent='Digite seu nome.';if(PF.handle&&!/^[a-z0-9._]{3,30}$/.test(PF.handle))return er.textContent='Seu @ deve ter de 3 a 30 letras, números, ponto ou _.';
 const bad=LINKS.find(k=>PF.links[k.k]&&!/^https:\/\//.test(k.u(PF.links[k.k])));if(bad)return er.textContent=`Confira o link do ${bad.n}.`;
 const b=$('#psave');b.disabled=true;const row={name:PF.name.trim(),handle:PF.handle||null,role:PF.role.trim()||'Designer',bio:PF.bio.trim()||null,location:PF.location.trim()||null,avatar_path:PF.avatar_path,banner_path:PF.banner_path,links:PF.links};
 const {error}=await sb.from('profiles').update(row).eq('id',U().id);b.disabled=false;
 if(error)return er.textContent=String(error.message).includes('duplicate')?'Esse @ já está em uso. Escolha outro.':'Não foi possível salvar agora.';
 Object.assign(U(),row,{handle:row.handle||''});PF=null;renderActs();renderConta();toast('Perfil salvo')}

/* ===== PERFIL PÚBLICO ===== */
async function renderPerfil(handle){const v=$('[data-view=perfil]');v.innerHTML=`<div class="wrap pg"><div class="empty">Carregando perfil…</div></div>`;
 const {data:p}=await sb.from('public_profiles').select('*').eq('handle',String(handle).toLowerCase()).maybeSingle();
 if(!p){v.innerHTML=`<div class="wrap pg"><div class="gate">${ic('user')}<h2>Perfil não encontrado</h2><p>Confira o @ ou explore os arquivos da comunidade.</p><a class="btn pri" href="#arquivos" style="margin-top:12px">Explorar arquivos</a></div></div>`;return}
 const mine=FILES.filter(f=>!f.demo&&f.author_id===p.id);
 v.innerHTML=`<div class="wrap pg">${pfHeader(p)}${U()?.id===p.id?`<div style="margin-top:18px"><a class="btn sm" href="#conta">Editar perfil</a></div>`:''}<h2 style="font-size:24px;margin:44px 0 16px">Arquivos publicados <span class="mu" style="font-size:16px;font-weight:600">${mine.length}</span></h2>${mine.length?`<div class="grid">${mine.map(card).join('')}</div>`:'<div class="empty">Nenhum arquivo publicado ainda.</div>'}</div>`}

/* ===== ADMIN ===== */
let AT='fila';
async function renderAdmin(){const v=$('[data-view=admin]'),u=U();
if(!u||!u.is_admin){v.innerHTML=`<div class="wrap pg"><div class="gate">${ic('lock')}<h2>Área da equipe</h2><p>Esta página é só para administradores do PSD Brasil.</p></div></div>`;return}
v.innerHTML=`<div class="wrap pg"><div class="ph"><div><h1>Admin</h1><p>Aprove arquivos da comunidade e publique arquivos oficiais da equipe.</p></div></div><div class="tabs">${[['fila','Em análise'],['novo','Enviar arquivo oficial'],['pub','Publicados']].map(t=>`<button class="${AT===t[0]?'on':''}" data-at="${t[0]}">${t[1]}</button>`).join('')}</div><div id="admc"><div class="empty">Carregando…</div></div></div>`;
const c=$('#admc');
if(AT==='novo'){c.innerHTML=`<form class="wsp" id="fofi" style="max-width:640px"><div class="fl"><label for="ot">Título</label><input class="in" id="ot" maxlength="140" placeholder="Ex.: Flyer culto de jovens PSD editável"></div><div class="fl"><label for="oc">Categoria</label><select class="in" id="oc">${CATS.map(c=>`<option>${esc(c[0])}</option>`).join('')}</select></div><div class="fl"><label for="of">Formato</label><select class="in" id="of">${['PSD','PNG','Vetor','Mockup','Fonte','Vídeo'].map(x=>`<option>${x}</option>`).join('')}</select></div><label class="chk"><input type="checkbox" id="op">Arquivo Premium (só para assinantes)</label><div class="fl"><label for="oa">Arquivo</label><input class="in" id="oa" type="file" style="padding-top:10px"></div><div class="fl"><label for="ov">Prévia (JPG ou PNG, opcional — PSD usa a miniatura dele)</label><input class="in" id="ov" type="file" accept="image/png,image/jpeg,image/webp" style="padding-top:10px"></div><div class="err" id="oerr" role="alert"></div><button class="btn pri w100" id="obtn">Publicar arquivo oficial</button></form>`;return}
const q=sb.from('files').select('*').order('created_at',{ascending:false}).limit(200);
const {data,error}=AT==='fila'?await q.eq('status','em_analise'):await q.eq('status','publicado');
if(error){c.innerHTML='<div class="empty">Não foi possível carregar.</div>';return}
if(!data.length){c.innerHTML=`<div class="empty">${AT==='fila'?'Nenhum arquivo esperando análise.':'Nenhum arquivo publicado ainda.'}</div>`;return}
c.innerHTML=`<div class="adm">${data.map(r=>`<div class="fr2"><div class="tn" ${r.preview_path?`style="background-image:url('${esc(pubUrl(r.preview_path))}')"`:''}>${r.preview_path?'':esc(r.format)}</div><div><b>${esc(r.title)}</b><small>${esc(r.category)} · ${esc(r.format)} · ${r.is_premium?'Premium':'Grátis'} · ${fsz(r.size_bytes)} · ${r.source==='comunidade'?'Comunidade':'Equipe'}${AT==='pub'?' · '+nf(r.downloads)+' downloads':''}</small></div><div class="ac"><button class="btn sm" data-aget="${r.id}" data-b="${r.bucket}" data-p="${esc(r.storage_path)}">${ic('dl')}</button>${AT==='fila'?`<button class="btn sm go" data-ok="${r.id}">Aprovar</button><button class="btn sm" data-no="${r.id}">Recusar</button>`:`<button class="btn sm gh" data-unpub="${r.id}">Despublicar</button>`}</div></div>`).join('')}</div>`}
async function adminSet(id,status){const {error}=await sb.from('files').update({status}).eq('id',id);if(error){toast('Não foi possível atualizar.');return}toast(status==='publicado'?'Arquivo publicado':status==='recusado'?'Arquivo recusado':'Arquivo despublicado');await loadCatalog();renderAdmin()}
async function adminUpload(){const er=$('#oerr'),t=$('#ot').value.trim(),file=$('#oa').files[0],pv=$('#ov').files[0];
 if(t.length<2)return er.textContent='Dê um título ao arquivo.';if(!file)return er.textContent='Escolha o arquivo.';if(file.size>MAXUP)return er.textContent=`O arquivo passa de ${fsz(MAXUP)}, o limite do servidor.`;
 const b=$('#obtn');b.disabled=true;b.textContent='Enviando…';er.textContent='';
 const id=uid(),path=`${id}/${safeName(file.name)}`;
 const {error}=await sb.storage.from('arquivos').upload(path,file,{contentType:file.type||'application/octet-stream'});
 if(error){er.textContent='Falha no envio do arquivo.';b.disabled=false;b.textContent='Publicar arquivo oficial';return}
 let prev=null;const img=pv?await shrink(pv,900):await makeThumb(file,900);
 if(img){prev=`equipe/${id}.jpg`;const {error:pe}=await sb.storage.from('previas').upload(prev,img,{contentType:'image/jpeg'});if(pe)prev=null}
 const {error:e2}=await sb.from('files').insert({title:t,category:$('#oc').value,format:$('#of').value,is_premium:$('#op').checked,source:'equipe',author_id:U().id,status:'publicado',bucket:'arquivos',storage_path:path,preview_path:prev,size_bytes:file.size});
 if(e2){er.textContent='Arquivo enviado, mas não foi registrado.';b.disabled=false;b.textContent='Publicar arquivo oficial';return}
 toast('Arquivo oficial publicado');await loadCatalog();renderAdmin()}

/* ===== ROTEADOR ===== */
const R={inicio:renderHome,arquivos:renderArquivos,agentes:renderAgentes,sites:renderSites,drive:renderDrive,enviar:renderEnviar,planos:renderPlanos,entrar:renderEntrar,cadastrar:renderCadastrar,conta:renderConta,admin:renderAdmin};
function render(keepScroll){let r=decodeURIComponent(location.hash.slice(1)),arg=null;
if(r.startsWith('@')&&r.length>1){arg=r.slice(1);r='perfil'}else if(!R[r])r='inicio';
if((r==='entrar'||r==='cadastrar')&&U()){location.hash='drive';return}
$$('.view').forEach(v=>v.classList.toggle('on',v.dataset.view===r));$$('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===r));$('#nav').classList.remove('open');
if(r==='perfil'){if(sb)renderPerfil(arg)}else R[r]();if(!keepScroll)window.scrollTo(0,0)}
addEventListener('hashchange',()=>render());

/* ===== EVENTOS ===== */
document.addEventListener('click',async e=>{const t=e.target,c=s=>t.closest(s);let x;
if(c('[data-close]')||t.id==='ov'){close();if(!c('a'))return}
if(c('a.au'))return;
if(x=c('[data-q]')){F.q=x.dataset.q;F.cat='';F.fmt=[];F.lic='';F.src=''}
if(x=c('[data-cat]')){F.cat=x.dataset.cat;F.q='';F.fmt=[];F.lic='';F.src=''}
if(x=c('[data-src]')){F.src=x.dataset.src;F.q='';F.cat=''}
if(c('[data-q],[data-cat],[data-src]')&&location.hash==='#arquivos'){renderArquivos();window.scrollTo(0,0)}
if(x=c('.card')){openFile(x.dataset.id);return}
if(x=c('[data-plan]')){choosePlan(x.dataset.plan);return}
if(c('[data-goplans]')){close();location.hash='planos';return}
if(x=c('[data-dl]')){doDownload(x.dataset.dl);return}
if(x=c('[data-fav]')){toggleFav(x.dataset.fav);return}
if(x=c('[data-dt]')){DT=x.dataset.dt;renderDrive();return}
if(x=c('[data-get]')){getDrive(x.dataset.get);return}
if(x=c('[data-pub]')){pubForm(x.dataset.pub);return}
if(x=c('[data-del]')){confirmDel(x.dataset.del);return}
if(x=c('[data-dodel]')){x.disabled=true;doDelete(x.dataset.dodel);return}
if(x=c('[data-ct]')){if(CT==='perfil'&&$('#fprof'))readPF();CT=x.dataset.ct;renderConta();return}
if(x=c('[data-qx]')){const i=Q.findIndex(q=>q.id===x.dataset.qx);if(i>=0){if(Q[i].turl)URL.revokeObjectURL(Q[i].turl);Q.splice(i,1)}renderEnviar();return}
if(t.closest('#qclr')){Q.splice(0).forEach(q=>q.turl&&URL.revokeObjectURL(q.turl));renderEnviar();return}
if(t.closest('#qgo')){runQueue();return}
if(t.closest('#psave')){e.preventDefault();saveProfile();return}
if(x=c('[data-at]')){AT=x.dataset.at;renderAdmin();return}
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
if(t.dataset.qf){const q=Q.find(y=>y.id===t.dataset.q);if(q&&t.dataset.qf==='title')q.title=t.value;return}
if(t.closest('#fprof')&&PF){readPF();if(t.id==='pbio')$('#bioc').textContent=t.value.length;drawPrev()}});
document.addEventListener('change',e=>{const t=e.target;
if(t.dataset.qf){const q=Q.find(y=>y.id===t.dataset.q);if(!q)return;const f=t.dataset.qf;if(f==='pub'){q.pub=t.checked;t.closest('.qi').classList.toggle('pb',q.pub)}else if(f==='pro')q.pro=t.value==='1';else q[f]=t.value;return}
if(t.id==='fin2'){addQueue([...t.files]);t.value='';return}
if(t.id==='fban'||t.id==='fav'){upPerfil(t.files[0],t.id==='fban'?'banner':'avatar');t.value='';return}
if(!t.closest('#side')&&t.id!=='fsort')return;
if(t.dataset.fmt){F.fmt=$$('#side [data-fmt]:checked').map(i=>i.dataset.fmt)}else if(t.name==='lic')F.lic=t.value;else if(t.name==='src')F.src=t.value;else if(t.id==='fcat')F.cat=t.value;else if(t.id==='fsort')F.sort=t.value;drawGrid()});
document.addEventListener('submit',async e=>{const t=e.target;e.preventDefault();
if(t.id==='bigsearch'){goSearch($('#bq').value,'');return}
if(t.id==='pubf'){doPublish(t.dataset.id);return}
if(t.id==='fofi'){adminUpload();return}
if(t.id==='fprof'){saveProfile();return}
if(t.id==='flogin'){const em=$('#le').value.trim().toLowerCase(),pw=$('#lp').value,er=$('#lerr');if(!okMail(em))return er.textContent='Digite um e-mail válido.';if(!pw)return er.textContent='Digite sua senha.';
 const b=$('#lbtn');b.disabled=true;const {error}=await sb.auth.signInWithPassword({email:em,password:pw});b.disabled=false;if(error)er.textContent=authErr(error);return}
if(t.id==='fsign'){const n=$('#sn').value.trim(),em=$('#se').value.trim().toLowerCase(),pw=$('#sp').value,er=$('#serr');if(n.length<2)return er.textContent='Digite seu nome.';if(!okMail(em))return er.textContent='Digite um e-mail válido.';if(pw.length<8)return er.textContent='A senha precisa ter no mínimo 8 caracteres.';if(!$('#st').checked)return er.textContent='Aceite os termos para continuar.';
 const b=$('#sbtn');b.disabled=true;const {data,error}=await sb.auth.signUp({email:em,password:pw,options:{data:{name:n,role:$('#sr').value},emailRedirectTo:SITE}});b.disabled=false;
 if(error)return er.textContent=authErr(error);
 if(!data.session){$('#fsign').innerHTML=`<h1>Confirme seu e-mail</h1><p class="s">Enviamos um link de confirmação para <b>${esc(em)}</b>. Abra o e-mail, clique no link e depois entre com sua senha.</p><a class="btn pri w100" href="#entrar">Ir para Entrar</a>`}return}
if(t.id==='fnew'||t.id==='fpass'){const pw=(t.id==='fnew'?$('#np'):$('#np2')).value,er=t.id==='fnew'?$('#nerr'):$('#pserr');if(pw.length<8)return er.textContent='A senha precisa ter no mínimo 8 caracteres.';const {error}=await sb.auth.updateUser({password:pw});if(error)return er.textContent=authErr(error);if(t.id==='fnew')close();else t.reset();toast('Senha atualizada');return}
});

/* ===== INÍCIO ===== */
renderActs();render();
if(!sb){toast('Configuração do servidor ausente: preencha o config.js.',8000);return}
loadCatalog().then(()=>render(true));
let first=true;
sb.auth.onAuthStateChange((ev,session)=>{setTimeout(async()=>{
 if(ev==='PASSWORD_RECOVERY')newPassModal();
 if(ev==='TOKEN_REFRESHED')return;
 await loadUser(session);
 renderActs();
 if(ev==='SIGNED_IN'&&!first){const p=S.pending;setPending(null);if(p&&p!=='gratis'){location.hash='planos';setTimeout(()=>choosePlan(p),80);return}if(/^#(entrar|cadastrar)$/.test(location.hash)||!location.hash){location.hash='drive';return}}
 if(ev==='SIGNED_OUT'){S.favs=[];PF=null}
 first=false;if(!upBusy)render(true)},0)});
})();
