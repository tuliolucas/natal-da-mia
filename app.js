{
const $=i=>document.getElementById(i);
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};

// Stored values stay in Portuguese (the API checks them); only the labels change with the language.
const TAGS=['vegetariano','vegano','sem glúten','tem castanhas'];
const L={
pt:{
  lang:'English',flag:'gb',langA:'Switch to English',
  art:'Vocês estão convidados para o Natal na Casa da Mia: Aline e Henrique de gorro de Papai Noel e a Mia de tiara de rena fazendo joinha, com azevinho, luzinhas e rodelas de laranja',
  when:'Quinta, 24 de dezembro, a partir das 18h',findPlace:'Buscando o endereço…',askPlace:'Pede o endereço pra Aline.',map:'Abrir no Maps',cal:'Pôr no Google Agenda',
  calText:'Cada casa leva uma comida e uma brincadeira de Natal. ',
  poke:'Cutucar o peru',ruleH:'Regra da casa',ruleBig:'Cada casa leva uma comida e uma brincadeira de Natal',ruleSmall:'E brincadeira não é brincadeira: a Aline tá falando sério.',
  says0:'Psiu. Eu sou o prato principal e ninguém me consultou. (Me cutuca.)',
  lines:['Traz salpicão. Muito salpicão. Por favor.','Uva-passa no arroz pode. Em mim, jamais.','A Mia disse que eu sou fofo. Isso não vai me salvar.','Brincadeira sugerida: esconde-esconde. Eu começo.','"Chegou, vai comendo." Começa pelo salpicão, tá?','Ano que vem eu peço pra ser vegetariano.','Para de me cutucar, eu já tô temperado.'],
  ftitle:'O que sua casa vai levar?',ftitleEdit:'Mudou o plano?',whoL:'Quem vem',whoP:'Ex.: Túlio e Edyta',dishL:'Comida (pode deixar em branco se ainda não decidiu)',dishP:'Um prato pra dividir',
  itIs:'É',k_salgado:'Salgado',k_doce:'Doce',k_bebida:'Bebida',k_outro:'Outra coisa',tagsL:'Bom saber (opcional)',
  tags:{'vegetariano':'Vegetariano','vegano':'Vegano','sem glúten':'Sem glúten','tem castanhas':'Tem castanhas'},
  gameL:'Brincadeira',gameP:'Ex.: mímica de filmes de Natal',idea:'Sem ideia? Sorteia uma 🎲',idea2:'Outra? Sorteia de novo 🎲',
  ideas:['Mímica de filmes de Natal','Quem sou eu? (post-it na testa)','Desenho de olhos fechados: o Papai Noel','Stop (adedonha) natalino','Adivinha a música de Natal pelos emojis','Batata quente com prenda surpresa','Caça ao tesouro pra criançada','Imagem & Ação natalino','Quiz: quem conhece melhor a Mia?','Karaokê de músicas de Natal','Dança da cadeira natalina','Telefone sem fio de Natal'],
  howMany:'Quantos vêm?',adults:'Adultos',kidsL:'Crianças',lessA:'Um adulto a menos',moreA:'Um adulto a mais',lessK:'Uma criança a menos',moreK:'Uma criança a mais',
  go:'Entrar na lista',goEdit:'Salvar mudança',cancel:'Deixa, fica como estava',del:'Tirar da lista',delSure:'Certeza? Toca de novo pra tirar',
  edit:'Editar',remove:'Tirar',sure:'Certeza? Toca de novo',removed:'Tirado da lista.',wait:'Um segundinho…',
  needName:'Falta o nome.',needKind:'É salgado, doce, bebida ou outra coisa?',offline:'Não deu pra falar com a lista. Confere a internet e tenta de novo.',failed:'Não salvou. Tenta de novo, por favor.',
  saved:(n,x)=>`${n} na lista!`+(!x.game?' Não esquece da brincadeira!':!x.dish?' Falta só dizer a comida.':' Comida e brincadeira, casa nota 10!'),
  whoH:'Quem vem',gamesH:'Brincadeiras da noite',tableH:'Na mesa até agora',c_salgado:'Salgados',c_doce:'Doces',c_bebida:'Bebidas',c_outro:'Outras coisas',
  counting:'Contando as cabeças…',loadingGames:'Preparando a diversão…',setting:'Pondo a mesa…',noLoad:'A lista não carregou. Atualiza a página, por favor.',
  empty:{salgado:'Nada salgado ainda. O peru tá se sentindo sozinho.',doce:'Nenhum doce ainda. Isso é grave.',bebida:'Ninguém trouxe bebida ainda. Vai ser água de torneira?',outro:'Gelo, copos, guardanapo, uma playlist? Coloca aqui.'},
  n:(k,c)=>c+' '+({salgado:['salgado','salgados'],doce:['doce','doces'],adult:['adulto','adultos'],kid:['criança','crianças'],person:['pessoa','pessoas'],game:['brincadeira','brincadeiras'],house:['casa ainda sem brincadeira','casas ainda sem brincadeira']}[k][c===1?0:1]),
  nudge0:'Nada ainda! Chega primeiro e escolhe o melhor.',nudgeSweet:'Nenhum doce na lista ainda. Se você é formiga, a hora é agora.',nudgeSugar:'Muito açúcar! Um salgado salvaria a noite.',nudgeOk:'Mesa equilibrada. Traz o que você ama.',
  noGames:'Nenhuma brincadeira ainda. A Aline está de olho.',gamesLead0:'Lembra: cada casa traz uma.',gamesLead:c=>`${L.pt.n('game',c)} na programação. ${c>=4?'A noite vai ser longa!':'Cabe mais!'}`,
  by:'Puxada por ',nobody:'Ninguém na lista ainda. Coloca sua casa!',listed:'na lista',and:' e ',tap:'Toca num nome pra mudar.',noDish:'falta a comida',noGame:'falta a brincadeira',
  packH:'Antes de sair de casa',packLead:'Marca aqui enquanto arruma as coisas. Só você vê esta lista.',
  pack:['Sua comida pra dividir','Sua brincadeira (e o que ela precisar: papel, caneta, prenda…)','Roupa natalina: gorro, suéter feio, chifre de rena, tudo vale','Algo pra beber, se quiser','Fome. Chegou, vai comendo'],
  days:d=>`Faltam ${d} dias`,hours:h=>`Faltam ${h} horas`,now:'Já começou! Chegou, vai comendo.',after:'Obrigado por virem!',
  foot1:'Chegou, vai comendo.',foot2:'Até quinta! Aline, Henrique e Mia',foot3:'Página feita com carinho por Túlio e Edyta'},
en:{
  lang:'Português',flag:'br',langA:'Mudar para português',
  art:"You're invited to Christmas at Mia's house: Aline and Henrique in Santa hats and Mia in a reindeer headband giving a thumbs up, framed by holly, fairy lights and orange slices",
  when:'Thursday 24 December, from 18:00',findPlace:'Finding the address…',askPlace:'Ask Aline for the address.',map:'Open in Maps',cal:'Add to Google Calendar',
  calText:'Every household brings one dish and one Christmas game. ',
  poke:'Poke the turkey',ruleH:'House rule',ruleBig:'Every household brings one dish and one Christmas game',ruleSmall:"And the game is no joke: Aline means it.",
  says0:"Psst. I'm the main course and nobody asked me. (Poke me.)",
  lines:['Bring salpicão. Lots of salpicão. Please.','Raisins in the rice? Fine. In me? Never.','Mia says I\'m cute. That won\'t save me.','Suggested game: hide and seek. I go first.','"Just arrived? Start eating." Start with the salpicão, OK?','Next year I\'m asking to be vegetarian.','Stop poking me, I\'m already seasoned.'],
  ftitle:'What is your household bringing?',ftitleEdit:'Change of plans?',whoL:"Who's coming",whoP:'E.g. Túlio and Edyta',dishL:"Food (leave empty if you haven't decided)",dishP:'A dish to share',
  itIs:'It is',k_salgado:'Savoury',k_doce:'Sweet',k_bebida:'Drink',k_outro:'Something else',tagsL:'Good to know (optional)',
  tags:{'vegetariano':'Vegetarian','vegano':'Vegan','sem glúten':'Gluten-free','tem castanhas':'Has nuts'},
  gameL:'Game',gameP:'E.g. Christmas movie charades',idea:'No idea? Pick one for me 🎲',idea2:'Another one? 🎲',
  ideas:['Christmas movie charades','Who am I? (sticky note on the forehead)','Draw Santa with your eyes closed','Christmas Scattergories','Guess the Christmas song from emojis','Hot potato with a surprise gift','Treasure hunt for the kids','Christmas Pictionary','Quiz: who knows Mia best?','Christmas carol karaoke','Christmas musical chairs','Christmas telephone game'],
  howMany:'How many of you?',adults:'Grown-ups',kidsL:'Kids',lessA:'One grown-up fewer',moreA:'One more grown-up',lessK:'One kid fewer',moreK:'One more kid',
  go:'Add to the list',goEdit:'Save the change',cancel:'Never mind, keep it as it was',del:'Remove from the list',delSure:'Sure? Tap again to remove',
  edit:'Edit',remove:'Remove',sure:'Sure? Tap again',removed:'Taken off the list.',wait:'One second…',
  needName:'We need a name.',needKind:'Is it savoury, sweet, a drink or something else?',offline:'We could not reach the list. Check your connection and try again.',failed:'That did not save. Please try again.',
  saved:(n,x)=>`${n} is on the list!`+(!x.game?" Don't forget the game!":!x.dish?' Just tell us the food.':' Food and a game, perfect!'),
  whoH:"Who's coming",gamesH:"Tonight's games",tableH:'On the table so far',c_salgado:'Savoury',c_doce:'Sweet',c_bebida:'Drinks',c_outro:'Everything else',
  counting:'Counting heads…',loadingGames:'Getting the fun ready…',setting:'Setting the table…',noLoad:'The list did not load. Please refresh the page.',
  empty:{salgado:'Nothing savoury yet. The turkey feels lonely.',doce:'No dessert yet. This is serious.',bebida:'No drinks yet. Tap water, then?',outro:'Ice, cups, napkins, a playlist? Add it here.'},
  n:(k,c)=>c+' '+({salgado:['savoury','savoury'],doce:['sweet','sweet'],adult:['grown-up','grown-ups'],kid:['kid','kids'],person:['person','people'],game:['game','games'],house:['household still without a game','households still without a game']}[k][c===1?0:1]),
  nudge0:'Nothing yet! Go first and pick the good stuff.',nudgeSweet:"No dessert on the list yet. If you have a sweet tooth, now's your moment.",nudgeSugar:'So much sugar! Something savoury would save us.',nudgeOk:'Nicely balanced. Bring whatever you love.',
  noGames:'No games yet. Aline is watching.',gamesLead0:'Remember: one per household.',gamesLead:c=>`${L.en.n('game',c)} on the programme. ${c>=4?"It's going to be a long night!":'Room for more!'}`,
  by:'Run by ',nobody:'Nobody on the list yet. Add your household!',listed:'on the list',and:' and ',tap:'Tap a name to change it.',noDish:'no food yet',noGame:'no game yet',
  packH:'Before you leave home',packLead:'Tick things off as you pack. Only you see this list.',
  pack:['Your dish to share','Your game (and what it needs: paper, pens, a small prize…)','Christmas outfit: Santa hat, ugly jumper, reindeer antlers, anything goes','Something to drink, if you like','An appetite. Just arrived? Start eating'],
  days:d=>`${d} days to go`,hours:h=>`${h} hours to go`,now:"It's happening now! Start eating.",after:'Thanks for coming!',
  foot1:'Just arrived? Start eating.',foot2:'See you Thursday! Aline, Henrique and Mia',foot3:'Page made with love by Túlio and Edyta'}};

const FLAGS={
  gb:'<svg viewBox="0 0 60 30" aria-hidden="true"><clipPath id="fs"><path d="M0 0v30h60V0z"/></clipPath><clipPath id="ft"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><g clip-path="url(#fs)"><path d="M0 0v30h60V0z" fill="#012169"/><path d="M0 0l60 30m0-30L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30m0-30L0 30" clip-path="url(#ft)" stroke="#C8102E" stroke-width="4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/></g></svg>',
  br:'<svg viewBox="0 0 60 42" aria-hidden="true"><path d="M0 0h60v42H0z" fill="#009c3b"/><path d="M30 5l25 16-25 16L5 21z" fill="#ffdf00"/><circle cx="30" cy="21" r="9" fill="#002776"/><path d="M21.4 19.2q9-2.6 17.4 3.4" stroke="#fff" stroke-width="1.6" fill="none"/></svg>'};
let lang=store.get('mia-lang')||(/^pt/i.test(navigator.language||'')?'pt':'en');
const T=()=>L[lang];

// Live: a Google Apps Script that writes to a Google Sheet. Anywhere but the real site: a preview kept in this browser.
const API='https://script.google.com/macros/s/AKfycbztk08Qdi6467h_YfPZhjx6yD6kKjDeeYxL7k-dANt2Z8O-PmlGns846w-5pI3yvAVR/exec';
const live=location.hostname.endsWith('github.io');
async function call(fn,arg){
  if(!live){let r=JSON.parse(store.get('mia-demo')||'[]');
    if(fn==='save'){if(arg.id)r=r.map(x=>x.id===arg.id?arg:x);else r.push({...arg,id:'d'+Date.now()+Math.random()})}
    if(fn==='remove')r=r.filter(x=>x.id!==arg);
    store.set('mia-demo',JSON.stringify(r));return r}
  let r;try{r=await(await fetch(API,{method:'POST',body:JSON.stringify({fn,arg})})).json()}
  catch(e){throw new Error(T().offline)}
  if(r.place)place(r.place);
  if(!r.ok)throw new Error(r.error);return r.items}
// The address comes from the script, so it is not written in this public file.
let addr='';
function place(t){addr=t;$('place').textContent=t;const q=encodeURIComponent(t.replace('\n',', '));
  $('map').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(t.split('\n')[0].replace(/, [^,]*$/,'')+', Barcelona');
  $('cal').href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Natal na Casa da Mia')+'&dates=20261224T180000/20261224T230000&ctz=Europe/Madrid&location='+q+'&details='+encodeURIComponent(T().calText+location.origin+location.pathname);
  $('links').hidden=false}

let items=[],editing=null,people=2,kids=0,busy=false,seen=null,version=0,said=0,lastIdea=-1,loadFailed=false;
const el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
const say=(t,bad)=>{$('msg').textContent=t;$('msg').className=bad?'bad':''};
const setPeople=(a,k)=>{kids=Math.min(10,Math.max(0,k));people=Math.min(10,Math.max(kids?0:1,a));$('people').textContent=people;$('kids').textContent=kids};
$('less').onclick=()=>setPeople(people-1,kids);$('more').onclick=()=>setPeople(people+1,kids);
$('kless').onclick=()=>setPeople(people,kids-1);$('kmore').onclick=()=>setPeople(people,kids+1);

function formTexts(){const t=T();$('ftitle').textContent=editing?t.ftitleEdit:t.ftitle;$('go').textContent=editing?t.goEdit:t.go;
  $('del').textContent=$('del').dataset.sure?t.delSure:t.del;$('idea').textContent=lastIdea<0?t.idea:t.idea2}

function apply(){const t=T();document.documentElement.lang=lang==='pt'?'pt-BR':'en';
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);
  document.querySelectorAll('[data-tp]').forEach(e=>e.placeholder=t[e.dataset.tp]);
  document.querySelectorAll('[data-ta]').forEach(e=>e.setAttribute('aria-label',t[e.dataset.ta]));
  $('art').alt=t.art;$('lang').innerHTML=FLAGS[t.flag]+'<span>'+t.lang+'</span>';$('lang').setAttribute('aria-label',t.langA);
  const on=TAGS.filter((_,i)=>$('t'+i)?.checked);
  $('tags').innerHTML=TAGS.map((v,i)=>`<label><input type="checkbox" id="t${i}" value="${v}"${on.includes(v)?' checked':''}>${t.tags[v]}</label>`).join('');
  $('says').textContent=t.says0;formTexts();
  const ticks=JSON.parse(store.get('mia-pack')||'[]');
  $('pack').innerHTML=t.pack.map((x,i)=>`<label><input type="checkbox" id="p${i}"${ticks.includes(i)?' checked':''}><span>${x}</span></label>`).join('');
  const h=(new Date('2026-12-24T18:00:00+01:00')-Date.now())/36e5;
  $('count').textContent=h>36?t.days(Math.ceil(h/24)):h>1?t.hours(Math.round(h)):h>-6?t.now:t.after;
  if(addr)place(addr);else $('place').textContent=loadFailed?t.askPlace:t.findPlace;
  if(seen)draw(items);else if(loadFailed){$('nudge').textContent=t.noLoad}else{$('sum').textContent=t.counting;$('glead').textContent=t.loadingGames;$('nudge').textContent=t.setting}}
$('lang').onclick=()=>{lang=lang==='pt'?'en':'pt';store.set('mia-lang',lang);say('');apply()};
$('pack').onchange=()=>store.set('mia-pack',JSON.stringify(T().pack.map((_,i)=>i).filter(i=>$('p'+i).checked)));

$('idea').onclick=()=>{const I=T().ideas,taken=new Set(items.map(x=>x.game.toLowerCase()));const free=I.map((_,i)=>i).filter(i=>i!==lastIdea&&!taken.has(I[i].toLowerCase()));
  lastIdea=free.length?free[Math.floor(Math.random()*free.length)]:(lastIdea+1)%I.length;$('game').value=I[lastIdea];$('idea').textContent=T().idea2};

function actions(x,field,what){const t=T(),d=el('div'),e=el('button','',t.edit),r=el('button','',t.remove);
  e.setAttribute('aria-label',t.edit+' '+what);r.setAttribute('aria-label',t.remove+' '+what);
  e.onclick=()=>edit(x);
  r.onclick=()=>{if(r.dataset.sure)act('save',{...x,[field]:''},T().removed);else{r.dataset.sure=1;r.textContent=T().sure}};
  d.append(e,r);return d}
function fresh(x){return seen&&!seen.has(x.id)?' new':''}
function card(x){const li=el('li','card'+fresh(x));
  li.append(el('b','',x.dish),el('span','',x.name));
  if(x.tags.length)li.append(el('em','',x.tags.map(v=>T().tags[v]||v).join(', ')));
  li.append(actions(x,'dish',x.dish));return li}
function gameCard(x){const li=el('li','card'+fresh(x));
  li.append(el('b','',x.game),el('span','',T().by+x.name),actions(x,'game',x.game));return li}

function draw(list){const t=T(),n=t.n;
  items=list.map(x=>({...x,game:x.game||''}));const by=k=>items.filter(x=>x.dish&&x.kind===k),s=by('salgado').length,w=by('doce').length;
  for(const k of ['salgado','doce','bebida','outro']){const g=by(k);$(k).replaceChildren(...(g.length?g.map(card):[el('li','none',t.empty[k])]))}
  $('balance').hidden=!(s+w);$('b1').style.width=s/(s+w||1)*100+'%';$('b2').style.width=w/(s+w||1)*100+'%';
  $('n1').textContent=n('salgado',s);$('n2').textContent=n('doce',w);
  $('nudge').textContent=!(s+w)?t.nudge0:!w&&s>=3?t.nudgeSweet:w-s>1?t.nudgeSugar:t.nudgeOk;
  const games=items.filter(x=>x.game);
  $('games').replaceChildren(...(games.length?games.map(gameCard):[el('li','none',t.noGames)]));
  $('glead').textContent=games.length?t.gamesLead(games.length):t.gamesLead0;
  // one row per name; the same name twice counts once
  const g=new Map();for(const x of items){const k=x.name.toLowerCase(),o=g.get(k);if(o){o.people=Math.max(o.people,x.people);o.kids=Math.max(o.kids,x.kids||0);if(x.dish)o.dish=1;if(x.game)o.game=1}else g.set(k,{...x,kids:x.kids||0,src:x})}
  const all=[...g.values()],big=all.reduce((a,x)=>a+x.people,0),small=all.reduce((a,x)=>a+x.kids,0),noGame=all.filter(x=>!x.game).length;
  $('sum').textContent=!all.length?t.nobody
    :`${n('person',big+small)} ${t.listed}${small?`: ${n('adult',big)}${t.and}${n('kid',small)}`:''}. `+(noGame?n('house',noGame)+'. ':'')+t.tap;
  let c=0; // numbers count people, so the last one is the total
  $('guests').replaceChildren(...all.map(x=>{const li=el('li'),b=el('button'),from=c+1,size=x.people+x.kids;c+=size;
    const who=el('span','',x.name);who.append(el('small','',[x.people?n('adult',x.people):'',x.kids?n('kid',x.kids):''].filter(Boolean).join(t.and)));
    const miss=[!x.dish&&t.noDish,!x.game&&t.noGame].filter(Boolean);if(miss.length)who.append(el('em','',miss.join(' · ')));
    b.append(el('i','',size>1?from+'–'+c:from),who);b.onclick=()=>edit(x.src);li.append(b);return li}));
  seen=new Set(items.map(x=>x.id))}

function reset(){editing=null;lastIdea=-1;$('form').reset();setPeople(2,0);$('cancel').hidden=$('del').hidden=true;delete $('del').dataset.sure;formTexts()}
function edit(x){editing=x.id;$('name').value=x.name;$('dish').value=x.dish;$('game').value=x.game||'';setPeople(x.people,x.kids||0);
  document.querySelectorAll('[name=kind]').forEach(r=>r.checked=r.value===x.kind);
  TAGS.forEach((v,i)=>$('t'+i).checked=x.tags.includes(v));
  $('cancel').hidden=$('del').hidden=false;delete $('del').dataset.sure;formTexts();say('');
  $('form').scrollIntoView({block:'center'});$('dish').focus({preventScroll:true})}
$('del').onclick=()=>{const d=$('del');if(d.dataset.sure)act('remove',editing,T().removed);else{d.dataset.sure=1;d.textContent=T().delSure}};
$('cancel').onclick=()=>{reset();say('')};

async function act(fn,arg,done){
  if(busy)return false;busy=true;version++;$('go').disabled=true;say(T().wait);
  try{draw(await call(fn,arg));if(fn==='remove'&&arg===editing)reset();say(done);return true}
  catch(e){say(e&&e.message?e.message.replace(/^(Error|Exception): /,''):T().failed,true);return false}
  finally{busy=false;$('go').disabled=false}}

$('form').onsubmit=async e=>{e.preventDefault();
  const x={name:$('name').value.trim(),dish:$('dish').value.trim(),game:$('game').value.trim(),people,kids,kind:document.querySelector('[name=kind]:checked')?.value||'',tags:TAGS.filter((_,i)=>$('t'+i).checked)};
  if(!x.name)return say(T().needName,true);
  if(x.dish&&!x.kind)return say(T().needKind,true);
  if(editing)x.id=editing;
  if(await act('save',x,T().saved(x.name,x))){reset();snow()}};

function snow(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  for(let i=0;i<45;i++){const f=el('i','flake'),z=4+Math.random()*9;
    f.style.cssText=`left:${Math.random()*100}vw;width:${z}px;height:${z}px;--x:${Math.random()*120-60}px;animation-duration:${2.5+Math.random()*3}s;animation-delay:${Math.random()*.8}s`;
    f.onanimationend=()=>f.remove();document.body.append(f)}}

$('turkey').onclick=()=>{const l=T().lines;$('says').textContent=l[said++%l.length];const b=$('turkey');b.classList.remove('poke');void b.offsetWidth;b.classList.add('poke')};

async function refresh(){if(busy||document.hidden||document.querySelector('#table [data-sure]'))return;const v=version;
  try{const r=await call('list');loadFailed=false;if(v===version&&!busy&&JSON.stringify(r)!==JSON.stringify(items)||!seen)draw(r)}
  catch(e){if(!seen){loadFailed=true;$('nudge').textContent=T().noLoad;$('sum').textContent='';$('place').textContent=T().askPlace}}}
apply();refresh();setInterval(refresh,30000);document.addEventListener('visibilitychange',refresh);
}
