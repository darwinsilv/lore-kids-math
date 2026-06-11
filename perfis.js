// ======================================================
// PERFIS — Múltiplos Jogadores (perfis.js)
// ======================================================

const PERFIS_CSS = `
#screen-perfis{justify-content:flex-start;align-items:center;gap:14px;
  padding:20px 16px;overflow-y:auto;
  background:radial-gradient(ellipse at center,#1A1040 0%,#0D0B1E 100%);}
.pf-title{font-family:'Press Start 2P',monospace;font-size:.7rem;color:var(--neon-cyan);
  text-align:center;line-height:1.8;margin-top:8px;}
.pf-lista{display:flex;flex-direction:column;gap:12px;width:100%;max-width:380px;}
.pf-card{background:rgba(255,255,255,.06);border:2px solid rgba(255,255,255,.18);
  border-radius:16px;padding:16px;cursor:pointer;transition:all .2s;
  display:flex;align-items:center;gap:14px;position:relative;}
.pf-card:hover{background:rgba(255,255,255,.12);border-color:var(--neon-cyan);
  transform:translateY(-2px);box-shadow:0 4px 20px rgba(0,255,255,.2);}
.pf-emoji{font-size:2.4rem;flex-shrink:0;}
.pf-info{flex:1;min-width:0;}
.pf-nome{font-weight:900;font-size:1rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.pf-titulo{font-size:.7rem;color:var(--neon-gold);margin-top:2px;}
.pf-stats{font-size:.68rem;color:rgba(255,255,255,.5);margin-top:4px;}
.pf-del{position:absolute;top:8px;right:8px;background:rgba(255,0,68,.15);
  border:1px solid rgba(255,0,68,.3);color:var(--neon-red);border-radius:8px;
  padding:4px 7px;font-size:.8rem;cursor:pointer;line-height:1;transition:all .15s;}
.pf-del:hover{background:rgba(255,0,68,.35);}
.pf-novo{background:rgba(255,255,255,.05);border:2px dashed rgba(255,255,255,.25);
  border-radius:16px;padding:20px;color:rgba(255,255,255,.5);font-size:.95rem;
  font-weight:900;cursor:pointer;transition:all .2s;text-align:center;width:100%;}
.pf-novo:hover{border-color:var(--neon-green);color:var(--neon-green);background:rgba(0,255,136,.06);}
.btn-trocar-jogador{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.2);
  color:rgba(255,255,255,.6);border-radius:11px;padding:8px 14px;font-size:.78rem;
  font-weight:700;cursor:pointer;transition:all .15s;display:block;margin:2px auto 0;}
.btn-trocar-jogador:hover{background:rgba(255,255,255,.12);color:#fff;}
`;

(function(){
  const s=document.createElement('style');
  s.textContent=PERFIS_CSS;
  document.head.appendChild(s);
})();

// ======================================================
// CHAVES DE ARMAZENAMENTO
// ======================================================
const PF_KEYS=['lk_p1','lk_p2','lk_p3'];
const PF_ATIVO_K='lk_pativo';

// ======================================================
// UTILS DE PERFIL
// ======================================================
function pfGet(k){
  try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}
}
function pfSet(k,d){localStorage.setItem(k,JSON.stringify(d));}
function pfAtivoKey(){return localStorage.getItem(PF_ATIVO_K)||PF_KEYS[0];}
function pfAtivoData(){return pfGet(pfAtivoKey());}

function pfVazio(){
  return{
    nome:'',charIndex:0,xp:0,worldsDone:[],worldStars:{},
    streak:0,streakRecord:0,totalStars:0,currentWorld:0,
    sessoes:[],       // [{ts,xpG,dur,mi}]
    respostas:{},     // {'2x3':[{ts,ok,ms}]}
    erros:{},         // {'7x8':count}
    xpDiario:{},      // {'2025-06-08':xp}
    criadoEm:Date.now(),
  };
}

function pfTituloParaXP(xp){
  const T=[
    {min:0,   l:'Aprendiz', i:'⚗️'},
    {min:201, l:'Guerreiro',i:'🗡️'},
    {min:501, l:'Mestre',   i:'📚'},
    {min:1001,l:'Campeão',  i:'🏆'},
    {min:2001,l:'Lenda',    i:'🌟'},
  ];
  for(let j=T.length-1;j>=0;j--){if(xp>=T[j].min)return T[j];}
  return T[0];
}

// ======================================================
// MIGRAÇÃO DE DADOS ANTIGOS
// ======================================================
(function migrarDadosAntigos(){
  const OLD_KEY='lorekids_math_v1';
  const old=pfGet(OLD_KEY);
  if(!old||!old.playerName)return;
  // Só migra se nenhum perfil novo existe ainda
  const algumNovo=PF_KEYS.some(k=>pfGet(k)&&pfGet(k).nome);
  if(algumNovo)return;
  const novo=Object.assign(pfVazio(),{
    nome:old.playerName,
    charIndex:old.charIndex||0,
    xp:old.xp||0,
    worldsDone:old.worldsDone||[],
    worldStars:old.worldStars||{},
    streak:old.streak||0,
    streakRecord:old.streakRecord||0,
    totalStars:old.totalStars||0,
    currentWorld:old.currentWorld||0,
  });
  pfSet(PF_KEYS[0],novo);
  localStorage.setItem(PF_ATIVO_K,PF_KEYS[0]);
})();

// ======================================================
// OVERRIDE DE PERSIST / LOADSAVE / CLEARSAVE
// ======================================================
window.persist=function(){
  const k=pfAtivoKey();
  const p=pfAtivoData()||pfVazio();
  Object.assign(p,{
    nome:S.playerName,charIndex:S.charIndex,xp:S.xp,
    worldsDone:S.worldsDone,worldStars:S.worldStars,
    streak:S.streak,streakRecord:S.streakRecord,
    totalStars:S.totalStars,currentWorld:S.currentWorld,
  });
  pfSet(k,p);
};

window.loadSave=function(){
  const p=pfAtivoData();
  if(!p||!p.nome)return null;
  return{
    playerName:p.nome,charIndex:p.charIndex||0,xp:p.xp||0,
    worldsDone:p.worldsDone||[],worldStars:p.worldStars||{},
    streak:p.streak||0,streakRecord:p.streakRecord||0,
    totalStars:p.totalStars||0,currentWorld:p.currentWorld||0,
  };
};

window.clearSave=function(){
  localStorage.removeItem(pfAtivoKey());
};

// ======================================================
// RASTREAMENTO DE SESSÃO (alimenta relatório dos pais)
// ======================================================
let _pfSessaoTs=0,_pfSessaoXP=0,_pfSessaoMundo=0;

window.registrarInicioSessao=function(mundoIdx){
  _pfSessaoTs=Date.now();
  _pfSessaoXP=S.xp||0;
  _pfSessaoMundo=mundoIdx;
};

window.registrarFimSessao=function(){
  if(!_pfSessaoTs)return;
  const k=pfAtivoKey(),p=pfAtivoData()||pfVazio();
  const hoje=new Date().toISOString().slice(0,10);
  if(!p.sessoes)p.sessoes=[];
  const xpG=Math.max(0,(S.xp||0)-_pfSessaoXP);
  p.sessoes.push({ts:_pfSessaoTs,xpG,dur:Date.now()-_pfSessaoTs,mi:_pfSessaoMundo});
  if(p.sessoes.length>90)p.sessoes=p.sessoes.slice(-90);
  if(!p.xpDiario)p.xpDiario={};
  p.xpDiario[hoje]=(p.xpDiario[hoje]||0)+xpG;
  pfSet(k,p);
  _pfSessaoTs=0;
};

window.registrarResposta=function(mult,f,ok,ms){
  const k=pfAtivoKey(),p=pfAtivoData()||pfVazio();
  const chave=`${mult}x${f}`;
  if(!p.respostas)p.respostas={};
  if(!p.respostas[chave])p.respostas[chave]=[];
  p.respostas[chave].push({ts:Date.now(),ok,ms:ms||0});
  if(p.respostas[chave].length>50)p.respostas[chave]=p.respostas[chave].slice(-50);
  if(!ok){if(!p.erros)p.erros={};p.erros[chave]=(p.erros[chave]||0)+1;}
  pfSet(k,p);
};

// ======================================================
// TELA DE SELEÇÃO DE PERFIS
// ======================================================
function injetarTelaPerfis(){
  if(document.getElementById('screen-perfis'))return;
  const el=document.createElement('section');
  el.className='screen';el.id='screen-perfis';
  el.innerHTML=`
    <div class="pf-title">👤 ESCOLHER JOGADOR</div>
    <div class="pf-lista" id="pf-lista"></div>`;
  const app=document.getElementById('app');
  const ss=document.getElementById('screen-start');
  app.insertBefore(el,ss);
}

window.renderPerfisScreen=function(){
  injetarTelaPerfis();
  const lista=document.getElementById('pf-lista');
  if(!lista)return;
  let html='',count=0;

  PF_KEYS.forEach(k=>{
    const p=pfGet(k);
    if(!p||!p.nome)return;
    count++;
    const t=pfTituloParaXP(p.xp||0);
    const em=(typeof CHARS!=='undefined'&&CHARS[p.charIndex])?CHARS[p.charIndex].emoji:'🧙‍♂️';
    html+=`
    <div class="pf-card" onclick="pfSelecionar('${k}')">
      <div class="pf-emoji">${em}</div>
      <div class="pf-info">
        <div class="pf-nome">${p.nome}</div>
        <div class="pf-titulo">${t.i} ${t.l}</div>
        <div class="pf-stats">${p.xp||0} XP · ${p.totalStars||0} ⭐ · ${(p.worldsDone||[]).length}/9 mundos</div>
      </div>
      <button class="pf-del" onclick="pfConfDel(event,'${k}','${p.nome}')">🗑️</button>
    </div>`;
  });

  if(count<3){
    html+=`<button class="pf-novo" onclick="pfNovo()">＋ Novo Jogador</button>`;
  }
  if(count===0){
    html=`
    <div style="text-align:center;margin-bottom:4px">
      <div class="logo-main" style="font-size:1.2rem">LORE KIDS</div>
      <div class="logo-sub">⚔️ MATH ⚔️</div>
    </div>
    <button class="pf-novo" onclick="pfNovo()">⚔️ Começar Aventura!</button>`;
  }
  lista.innerHTML=html;
};

window.pfSelecionar=function(k){
  if(typeof persist==='function'&&typeof S!=='undefined'&&S.playerName)persist();
  localStorage.setItem(PF_ATIVO_K,k);
  if(typeof renderStart==='function')renderStart();
  if(typeof showScreen==='function')showScreen('screen-start');
};

window.pfNovo=function(){
  const slot=PF_KEYS.find(k=>!pfGet(k)||!pfGet(k).nome);
  if(!slot){alert('Máximo de 3 perfis atingido!');return;}
  pfSet(slot,pfVazio());
  localStorage.setItem(PF_ATIVO_K,slot);
  // Resetar estado
  if(typeof S!=='undefined'){
    Object.assign(S,{playerName:'',charIndex:0,xp:0,worldsDone:[],worldStars:{},
      streak:0,streakRecord:0,totalStars:0,currentWorld:0,lastPraise:-1});
  }
  if(typeof selChar!=='undefined')window.selChar=-1;
  const inp=document.getElementById('player-name-input');
  if(inp){inp.value='';inp.style.border='';}
  if(typeof buildCharGrid==='function')buildCharGrid();
  if(typeof showScreen==='function')showScreen('screen-character');
};

window.pfConfDel=function(e,k,nome){
  e.stopPropagation();
  const m=document.createElement('div');m.className='modal-overlay';
  m.innerHTML=`<div class="modal-box">
    <div class="modal-title">🗑️ EXCLUIR?</div>
    <div class="modal-text">Excluir <b>${nome}</b>?<br>Todo o progresso será perdido.</div>
    <button class="btn btn-danger" onclick="pfDel('${k}')">💀 Excluir</button>
    <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">← Cancelar</button>
  </div>`;
  document.body.appendChild(m);
};

window.pfDel=function(k){
  document.querySelectorAll('.modal-overlay').forEach(el=>el.remove());
  localStorage.removeItem(k);
  if(pfAtivoKey()===k){
    const outro=PF_KEYS.find(j=>j!==k&&pfGet(j)&&pfGet(j).nome);
    localStorage.setItem(PF_ATIVO_K,outro||PF_KEYS[0]);
  }
  renderPerfisScreen();
};

// Chamado pelo botão "👤 Trocar Jogador" na tela inicial
window.voltarPerfis=function(){
  if(typeof persist==='function'&&typeof S!=='undefined'&&S.playerName)persist();
  renderPerfisScreen();
  if(typeof showScreen==='function')showScreen('screen-perfis');
};

// ======================================================
// INICIALIZAÇÃO — mostrar tela de perfis na abertura
// ======================================================
window.addEventListener('load',function(){
  injetarTelaPerfis();
  renderPerfisScreen();
  // Verificar se há algum perfil válido
  const temPerfil=PF_KEYS.some(k=>{const p=pfGet(k);return p&&p.nome;});
  if(temPerfil){
    if(typeof showScreen==='function')showScreen('screen-perfis');
  }else{
    // Primeiro uso: ir direto para criar personagem
    pfSet(PF_KEYS[0],pfVazio());
    localStorage.setItem(PF_ATIVO_K,PF_KEYS[0]);
    if(typeof buildCharGrid==='function')buildCharGrid();
    if(typeof showScreen==='function')showScreen('screen-character');
  }
});

// Exportar utilitários para uso pelo painel dos pais
window.pfGetAll=function(){return PF_KEYS.map(k=>({key:k,data:pfGet(k)})).filter(p=>p.data&&p.data.nome);};
window.pfGetKey=pfGet;
window.PF_KEYS_EXP=PF_KEYS;
