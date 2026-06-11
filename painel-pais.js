// ======================================================
// PAINEL PARA PAIS — v2.0 (painel-pais.js)
// ======================================================

const PAIS_CSS = `
/* === TELA PRINCIPAL — flex column, sem overflow no body === */
#screen-painel-pais{
  background:var(--bg-deep);color:var(--text-main);
  font-family:'Nunito',sans-serif;
  overflow:hidden;padding:0;}
/* Header fixo no topo */
.pais-topo{
  background:linear-gradient(135deg,#7B2FBE,#4A90E2);
  color:#fff;padding:16px;flex-shrink:0;z-index:10;}
.pais-topo-titulo{font-size:1rem;font-weight:900;margin-bottom:4px;}
.pais-topo-sub{font-size:.72rem;opacity:.85;}
/* Área de scroll: ocupa todo espaço restante */
.pais-scroll{
  flex:1;overflow-y:auto;overflow-x:hidden;
  padding:12px 16px 8px;
  display:flex;flex-direction:column;gap:8px;
  scrollbar-width:thin;scrollbar-color:#7c3aed #1a1040;}
.pais-scroll::-webkit-scrollbar{width:5px;}
.pais-scroll::-webkit-scrollbar-thumb{background:#7c3aed;border-radius:3px;}
/* Rodapé fixo na base */
.pais-rodape{
  flex-shrink:0;padding:12px 16px;
  background:var(--bg-mid);
  border-top:1px solid rgba(255,255,255,.1);
  display:flex;gap:12px;}

/* === SELETOR DE PERFIL === */
.pais-pf-sel{display:flex;gap:8px;flex-wrap:wrap;padding:4px 0;}
.pais-pf-btn{background:#fff;border:2px solid #ddd;border-radius:22px;
  padding:6px 12px;font-size:.78rem;font-weight:700;cursor:pointer;
  color:#555;transition:all .2s;display:flex;align-items:center;gap:5px;}
.pais-pf-btn:hover{border-color:#7B2FBE;color:#7B2FBE;}
.pais-pf-btn.ativo{background:#7B2FBE;border-color:#7B2FBE;color:#fff;}

/* === SEÇÕES DOBRÁVEIS — display:none/block simples === */
.secao-pais{background:#fff;border-radius:10px;margin-bottom:2px;width:100%;
  box-shadow:0 1px 6px rgba(0,0,0,.1);}
.secao-header{width:100%;display:flex;justify-content:space-between;align-items:center;
  padding:14px 16px;background:none;border:none;cursor:pointer;
  font-weight:bold;font-size:15px;color:#1a1040;
  font-family:'Nunito',sans-serif;text-align:left;}
.secao-header:hover{background:rgba(0,0,0,.03);}
.secao-header .seta{font-size:12px;color:#888;flex-shrink:0;margin-left:8px;}
.secao-conteudo{padding:0 16px 16px;color:#333;font-size:14px;}

/* === STATS GRID === */
.stat-grid-pais{display:grid;grid-template-columns:1fr 1fr;gap:8px;}
.stat-card-pais{background:#f8f0ff;border-radius:10px;padding:11px;text-align:center;
  border:1px solid #e8d5ff;}
.stat-val-pais{font-size:1.1rem;font-weight:900;color:#7B2FBE;}
.stat-lbl-pais{font-size:.65rem;color:#888;margin-top:3px;}

/* === MAPA DE CALOR === */
.heatmap-dias{display:flex;gap:3px;margin-bottom:4px;}
.heatmap-dia-label{font-size:.55rem;color:#999;width:24px;text-align:center;font-weight:700;}
.heatmap-grid{display:flex;flex-direction:column;gap:3px;}
.heatmap-semana{display:flex;gap:3px;}
.heatmap-celula{width:24px;height:24px;border-radius:4px;transition:all .2s;}
.heatmap-celula.nivel-0{background:#e8e8f0;}
.heatmap-celula.nivel-1{background:#b3f0d4;}
.heatmap-celula.nivel-2{background:#4ade80;}
.heatmap-celula.nivel-3{background:#16a34a;}
.heatmap-legenda{display:flex;align-items:center;gap:5px;margin-top:6px;font-size:.62rem;color:#999;}
.heatmap-legenda span{width:12px;height:12px;border-radius:2px;display:inline-block;}

/* === GRÁFICO XP === */
.xp-chart{display:flex;align-items:flex-end;gap:5px;height:80px;padding:0 2px;
  border-bottom:1px dashed #ddd;}
.xp-chart-bar-wrap{display:flex;flex-direction:column;align-items:center;flex:1;height:100%;}
.xp-chart-bar{width:100%;background:linear-gradient(180deg,#7B2FBE,#4A90E2);
  border-radius:4px 4px 0 0;min-height:3px;transition:height .4s ease;position:relative;}
.xp-chart-bar:hover::after{content:attr(data-xp)' XP';position:absolute;
  bottom:calc(100% + 3px);left:50%;transform:translateX(-50%);
  background:#2d2d4e;color:#fff;font-size:.58rem;padding:2px 5px;
  border-radius:4px;white-space:nowrap;}
.xp-chart-label{font-size:.58rem;color:#999;margin-top:3px;}
.xp-chart-zero{font-size:.68rem;color:#bbb;text-align:center;padding:20px 0;}

/* === COMPARATIVO === */
.comp-row{display:flex;align-items:center;gap:8px;padding:7px 0;
  border-bottom:1px solid #f0f0f0;}
.comp-row:last-child{border-bottom:none;}
.comp-mult{font-size:.78rem;font-weight:900;color:#2d2d4e;width:32px;flex-shrink:0;}
.comp-barra-wrap{flex:1;}
.comp-pcts{display:flex;gap:6px;font-size:.7rem;align-items:center;}
.comp-pct-old{color:#999;}
.comp-pct-new{font-weight:900;color:#2d2d4e;}
.comp-seta{font-size:.85rem;}
.comp-seta.up{color:#16a34a;}
.comp-seta.down{color:#dc2626;}
.comp-seta.same{color:#999;}
.comp-vazio{font-size:.75rem;color:#aaa;text-align:center;padding:10px 0;}

/* === TEMPOS === */
.tempo-row{display:flex;align-items:center;justify-content:space-between;
  padding:7px 0;border-bottom:1px solid #f0f0f0;}
.tempo-row:last-child{border-bottom:none;}
.tempo-mult{font-size:.78rem;font-weight:900;color:#2d2d4e;}
.tempo-val{font-size:.78rem;font-weight:900;}
.tempo-val.ok{color:#16a34a;}
.tempo-val.lento{color:#dc2626;}
.tempo-aviso{font-size:.68rem;color:#dc2626;margin-left:4px;}

/* === ERROS PERSISTENTES === */
.erro-chip{display:inline-block;background:#fff0f0;border:1px solid #fca5a5;
  border-radius:20px;padding:4px 10px;font-size:.72rem;font-weight:700;
  color:#dc2626;margin:3px;}
.erros-vazio{font-size:.75rem;color:#16a34a;font-weight:700;}

/* === META SEMANAL === */
.meta-form{display:flex;flex-direction:column;gap:10px;}
.meta-row{display:flex;align-items:center;justify-content:space-between;}
.meta-lbl{font-size:.78rem;font-weight:700;color:#2d2d4e;}
.meta-controle{display:flex;align-items:center;gap:8px;}
.meta-num{font-family:'Nunito',sans-serif;font-size:.9rem;font-weight:900;
  width:54px;padding:6px;border:2px solid #ddd;border-radius:9px;
  text-align:center;color:#2d2d4e;outline:none;}
.meta-num:focus{border-color:#7B2FBE;}
.meta-progresso{background:#f0f0f0;border-radius:10px;padding:12px;margin-top:4px;}
.meta-prog-titulo{font-size:.7rem;font-weight:900;color:#2d2d4e;margin-bottom:8px;}
.meta-prog-row{display:flex;align-items:center;justify-content:space-between;
  font-size:.75rem;color:#555;margin-bottom:5px;}
.meta-prog-barra{background:#e0e0e0;border-radius:5px;height:8px;overflow:hidden;margin-top:3px;}
.meta-prog-fill{height:100%;background:linear-gradient(90deg,#7B2FBE,#4A90E2);
  border-radius:5px;transition:width .4s;}

/* === RECOMENDAÇÃO === */
.rec-card{background:linear-gradient(135deg,#f0f8ff,#f8f0ff);
  border:1px solid #c4b5fd;border-radius:12px;padding:14px;}
.rec-texto{font-size:.8rem;font-weight:700;color:#2d2d4e;line-height:1.7;}
.rec-destaque{color:#7B2FBE;font-weight:900;}

/* === DICAS === */
.dica-card{background:#f8fffe;border:1px solid #a7f3d0;
  border-radius:10px;padding:11px;margin-bottom:7px;}
.dica-titulo{font-size:.75rem;font-weight:900;color:#065f46;margin-bottom:3px;}
.dica-body{font-size:.7rem;color:#374151;line-height:1.6;}

/* === BOTÕES DO PAINEL === */
.btn-pais{font-family:'Nunito',sans-serif;font-size:.82rem;font-weight:900;
  padding:11px 18px;border:none;border-radius:11px;cursor:pointer;
  width:100%;margin:4px 0;transition:all .15s;}
.btn-pais-primario{background:linear-gradient(135deg,#7B2FBE,#4A90E2);color:#fff;}
.btn-pais-primario:hover{opacity:.9;}
/* No rodapé escuro: fundo semitransparente claro */
.btn-pais-secundario{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.25);}
.btn-pais-secundario:hover{background:rgba(255,255,255,.2);}
/* Nas seções claras internas: variante específica */
.secao-conteudo .btn-pais-secundario{background:#f0f0f0;color:#555;border:1px solid #ddd;}
.secao-conteudo .btn-pais-secundario:hover{background:#e0e0e0;}
.btn-pais-export{background:linear-gradient(135deg,#065f46,#059669);color:#fff;}
.btn-pais-perigo{background:#fee2e2;color:#dc2626;border:1px solid #fca5a5;}

/* === EXPORT TEXTAREA === */
.export-area{width:100%;height:180px;padding:10px;
  border:1px solid #ddd;border-radius:9px;font-size:.7rem;
  line-height:1.7;color:#2d2d4e;resize:none;font-family:'Courier New',monospace;
  background:#f9f9f9;margin-top:8px;}

/* === PIN === */
.pin-overlay{position:fixed;top:0;left:0;width:100%;height:100%;
  background:rgba(0,0,0,.82);display:flex;align-items:center;justify-content:center;
  z-index:2000;padding:20px;}
.pin-box{background:#1A1040;border:2px solid var(--neon-purple);
  border-radius:18px;padding:24px;max-width:280px;width:100%;text-align:center;}
.pin-titulo{font-family:'Press Start 2P',monospace;font-size:.65rem;
  color:var(--neon-purple);line-height:1.9;margin-bottom:10px;}
.pin-dots{display:flex;justify-content:center;gap:10px;margin:14px 0;}
.pin-dot{width:16px;height:16px;border-radius:50%;background:rgba(255,255,255,.15);
  border:2px solid rgba(255,255,255,.3);transition:all .2s;}
.pin-dot.filled{background:var(--neon-purple);border-color:var(--neon-purple);
  box-shadow:0 0 10px rgba(170,0,255,.5);}
.pin-keys{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px;}
.pin-key{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.2);
  color:#fff;font-family:'Nunito',sans-serif;font-size:1.2rem;font-weight:900;
  padding:12px;border-radius:10px;cursor:pointer;transition:all .1s;}
.pin-key:active{transform:scale(.9);background:rgba(170,0,255,.2);}
.pin-esqueci{background:none;border:none;color:rgba(255,255,255,.4);
  font-size:.7rem;cursor:pointer;margin-top:8px;text-decoration:underline;}
.pin-input-txt{width:100%;padding:10px;background:rgba(255,255,255,.07);
  border:2px solid rgba(255,255,255,.2);border-radius:9px;color:#fff;
  font-family:'Nunito',sans-serif;font-size:1rem;text-align:center;outline:none;
  margin-bottom:8px;}
.pin-input-txt:focus{border-color:var(--neon-purple);}
`;

(function injectPaisCSSv2(){
  const s=document.createElement('style');s.textContent=PAIS_CSS;
  document.head.appendChild(s);
})();

// ======================================================
// CONSTANTES
// ======================================================
const PAIS_PIN_KEY   ='lk_parent_pin';
const PAIS_PREFS_KEY ='lk_parent_prefs';

let _paisPrefs={
  soundEnabled:true,timerDifficulty:'normal',
  goalDias:5,goalMinutos:15,
};
let _paisPerfilKey=null; // perfil sendo visualizado no painel

function carregarPrefs(){
  try{const r=localStorage.getItem(PAIS_PREFS_KEY);if(r)Object.assign(_paisPrefs,JSON.parse(r));}catch(e){}
}
function salvarPrefs(){localStorage.setItem(PAIS_PREFS_KEY,JSON.stringify(_paisPrefs));}

// ======================================================
// ENTRADA — FLUXO DE PIN
// ======================================================
function openPainelPais(){
  carregarPrefs();
  const pinSalvo=localStorage.getItem(PAIS_PIN_KEY);
  if(!pinSalvo){
    showPINSetup();
  }else{
    showPINPrompt(pinSalvo,()=>{
      _paisPerfilKey=null; // usa ativo
      injectPainelScreen();
      renderPainelPais();
      showScreen('screen-painel-pais');
    });
  }
}

// --- Cadastrar PIN pela primeira vez ---
function showPINSetup(){
  let _fase=1,_p1='';
  const ov=document.createElement('div');ov.className='pin-overlay';ov.id='pin-overlay';
  function render(){
    ov.innerHTML=`
    <div class="pin-box">
      <div class="pin-titulo">🔐 PAINEL DOS PAIS</div>
      <p style="font-size:.72rem;color:rgba(255,255,255,.6);margin-bottom:2px;line-height:1.5">
        ${_fase===1?'Bem-vindo! Crie um PIN de 4 dígitos para proteger este painel.':'Confirme o PIN digitado.'}
      </p>
      <div class="pin-dots" id="pin-dots">
        ${[0,1,2,3].map(i=>`<div class="pin-dot" id="pd${i}"></div>`).join('')}
      </div>
      <div id="pin-error" style="font-size:.7rem;color:var(--neon-red);min-height:18px;margin-bottom:4px"></div>
      <div class="pin-keys">
        ${[1,2,3,4,5,6,7,8,9,'←',0,'✓'].map(k=>
          `<button class="pin-key" onclick="_setupPinPress('${k}')">${k}</button>`
        ).join('')}
      </div>
      <button class="btn btn-secondary" style="margin-top:12px;padding:9px;width:100%" onclick="closePIN()">Cancelar</button>
    </div>`;
  }
  render();
  document.body.appendChild(ov);

  let _entered='';
  window._setupPinPress=function(k){
    const err=document.getElementById('pin-error');
    if(k==='←'){_entered=_entered.slice(0,-1);}
    else if(k==='✓'){
      if(_entered.length<4){err.textContent='Digite 4 dígitos';return;}
      if(_fase===1){
        _p1=_entered;_entered='';_fase=2;
        err.textContent='';render();
        window._setupPinPress=arguments.callee; // mantém referência
      }else{
        if(_entered===_p1){
          localStorage.setItem(PAIS_PIN_KEY,_p1);
          ov.remove();
          _paisPerfilKey=null;
          injectPainelScreen();
          renderPainelPais();
          showScreen('screen-painel-pais');
        }else{
          err.textContent='❌ PINs não conferem. Tente novamente.';
          _entered='';_fase=1;_p1='';
          document.querySelectorAll('.pin-dot').forEach(d=>d.classList.remove('filled'));
        }
      }
      return;
    }else if(_entered.length<4){_entered+=k;}
    document.querySelectorAll('.pin-dot').forEach((d,i)=>d.classList.toggle('filled',i<_entered.length));
    if(_entered.length===4)setTimeout(()=>window._setupPinPress('✓'),200);
  };
}

// --- Pedir PIN existente ---
function showPINPrompt(pinCorreto,onSuccess){
  let _entered='';
  const ov=document.createElement('div');ov.className='pin-overlay';ov.id='pin-overlay';
  ov.innerHTML=`
  <div class="pin-box">
    <div class="pin-titulo">🔐 ÁREA DOS PAIS</div>
    <p style="font-size:.72rem;color:rgba(255,255,255,.5);margin-bottom:2px">Digite o PIN de 4 dígitos</p>
    <div class="pin-dots" id="pin-dots">
      ${[0,1,2,3].map(i=>`<div class="pin-dot" id="pd${i}"></div>`).join('')}
    </div>
    <div id="pin-error" style="font-size:.7rem;color:var(--neon-red);min-height:18px;margin-bottom:4px"></div>
    <div class="pin-keys">
      ${[1,2,3,4,5,6,7,8,9,'←',0,'✓'].map(k=>
        `<button class="pin-key" onclick="pinPress('${k}')">${k}</button>`
      ).join('')}
    </div>
    <button class="pin-esqueci" onclick="showForgotPIN()">Esqueci meu PIN</button>
    <button class="btn btn-secondary" style="margin-top:8px;padding:9px;width:100%" onclick="closePIN()">Cancelar</button>
  </div>`;
  document.body.appendChild(ov);
  window._pinOnSuccess=onSuccess;
  window._pinCorrect=pinCorreto;
  window._pinEntered='';
}

window.pinPress=function(k){
  const err=document.getElementById('pin-error');
  if(k==='←'){window._pinEntered=window._pinEntered.slice(0,-1);}
  else if(k==='✓'){
    if(window._pinEntered===window._pinCorrect){
      document.getElementById('pin-overlay')&&document.getElementById('pin-overlay').remove();
      window._pinOnSuccess&&window._pinOnSuccess();
    }else{
      err.textContent='❌ PIN incorreto!';
      window._pinEntered='';
      document.querySelectorAll('.pin-dot').forEach(d=>d.classList.remove('filled'));
    }
    return;
  }else if(window._pinEntered.length<4){window._pinEntered+=k;}
  document.querySelectorAll('.pin-dot').forEach((d,i)=>d.classList.toggle('filled',i<window._pinEntered.length));
  if(window._pinEntered.length===4)setTimeout(()=>window.pinPress('✓'),200);
};

window.closePIN=function(){
  const o=document.getElementById('pin-overlay');if(o)o.remove();
};

// --- Esqueci o PIN ---
window.showForgotPIN=function(){
  closePIN();
  const ov=document.createElement('div');ov.className='pin-overlay';ov.id='pin-overlay';
  ov.innerHTML=`
  <div class="pin-box">
    <div class="pin-titulo" style="font-size:.6rem">🔑 RECUPERAR PIN</div>
    <p style="font-size:.72rem;color:rgba(255,255,255,.6);margin-bottom:10px;line-height:1.5">
      Qual o nome do jogador cadastrado?
    </p>
    <input class="pin-input-txt" id="pin-nome-input" type="text" placeholder="Nome do jogador..." maxlength="15">
    <div id="pin-error" style="font-size:.7rem;color:var(--neon-red);min-height:18px;margin-bottom:4px"></div>
    <button class="btn btn-primary" style="margin:6px 0" onclick="verificarNomePIN()">✓ Confirmar</button>
    <button class="btn btn-secondary" style="padding:9px" onclick="closePIN()">← Cancelar</button>
  </div>`;
  document.body.appendChild(ov);
};

window.verificarNomePIN=function(){
  const inp=document.getElementById('pin-nome-input');
  const nome=(inp?inp.value:'').trim().toLowerCase();
  const todos=window.pfGetAll?window.pfGetAll():[];
  const achou=todos.some(p=>p.data&&p.data.nome&&p.data.nome.toLowerCase()===nome);
  if(achou){
    closePIN();
    // Permitir redefinir PIN
    localStorage.removeItem(PAIS_PIN_KEY);
    showPINSetup();
  }else{
    const err=document.getElementById('pin-error');
    if(err)err.textContent='❌ Nome não encontrado';
  }
};

// --- Trocar PIN dentro do painel ---
function changePIN(){
  const pinAtual=localStorage.getItem(PAIS_PIN_KEY)||'';
  showPINPrompt(pinAtual,()=>{
    localStorage.removeItem(PAIS_PIN_KEY);
    showPINSetup();
  });
}

// ======================================================
// INJETAR TELA DO PAINEL
// ======================================================
function injectPainelScreen(){
  if(document.getElementById('screen-painel-pais'))return;
  // Não usar inline style — deixar o CSS das classes .screen / .screen.active controlar display
  const html=`
  <section class="screen" id="screen-painel-pais">
    <div class="pais-topo">
      <div class="pais-topo-titulo">👨‍👩‍👧 Painel dos Pais</div>
      <div class="pais-topo-sub" id="pais-sub-titulo">Acompanhe o progresso do seu filho</div>
    </div>
    <div class="pais-scroll" id="pais-scroll"></div>
    <div class="pais-rodape">
      <button class="btn-pais btn-pais-export" onclick="exportarRelatorio()" style="flex:1">📄 Exportar</button>
      <button class="btn-pais btn-pais-secundario" onclick="showScreen('screen-start')" style="flex:1">← Voltar</button>
    </div>
  </section>`;
  document.getElementById('app').insertAdjacentHTML('beforeend',html);
}

// ======================================================
// RENDER PRINCIPAL
// ======================================================
function renderPainelPais(){
  carregarPrefs();

  // Perfil ativo do painel (default = perfil ativo do jogo)
  const todos=window.pfGetAll?window.pfGetAll():[];
  if(!_paisPerfilKey&&todos.length>0)_paisPerfilKey=todos[0].key;

  const perfil=_paisPerfilKey&&window.pfGetKey?window.pfGetKey(_paisPerfilKey):null;

  // Sub-título
  const subTitle=document.getElementById('pais-sub-titulo');
  if(subTitle)subTitle.textContent=perfil?`Progresso de ${perfil.nome}`:'Selecione um jogador';

  const scroll=document.getElementById('pais-scroll');
  if(!scroll)return;

  // Reconstruir todo o conteúdo do scroll
  scroll.innerHTML=`<div id="pais-perfil-sel"></div>`;
  renderPerfilSelector(todos);

  // Seções dobráveis
  const secoes=[
    {id:'stats',     titulo:'📊 Resumo',              render:()=>renderStats(perfil)},
    {id:'heatmap',   titulo:'📅 Frequência Semanal',  render:()=>renderHeatMap(perfil),aberta:true},
    {id:'xpchart',   titulo:'📈 Evolução de XP',      render:()=>renderXPChart(perfil)},
    {id:'comp',      titulo:'🎯 Comparativo de Acerto',render:()=>renderComparativo(perfil)},
    {id:'tempos',    titulo:'⏱️ Tempo de Resposta',    render:()=>renderTempos(perfil)},
    {id:'erros',     titulo:'⚠️ Contas para Reforçar', render:()=>renderErros(perfil)},
    {id:'meta',      titulo:'🏁 Meta Semanal',         render:()=>renderMeta(perfil),aberta:true},
    {id:'rec',       titulo:'💡 Recomendação',         render:()=>renderRecomendacao(perfil),aberta:true},
    {id:'dicas',     titulo:'📚 Dicas para Pais',      render:()=>renderDicas()},
    {id:'config',    titulo:'⚙️ Configurações',        render:()=>renderConfig()},
  ];

  secoes.forEach(({id,titulo,render,aberta})=>{
    const sec=document.createElement('div');
    sec.className='secao-pais';
    const display=aberta?'block':'none';
    const seta=aberta?'▲':'▼';
    sec.innerHTML=`
    <button class="secao-header" onclick="toggleSecao(this)">
      <span>${titulo}</span>
      <span class="seta">${seta}</span>
    </button>
    <div class="secao-conteudo" id="pais-body-${id}" style="display:${display}"></div>`;
    scroll.appendChild(sec);
    document.getElementById(`pais-body-${id}`).innerHTML=render()||'';
  });
}

window.toggleSecao=function(botao){
  const conteudo=botao.nextElementSibling;
  const seta=botao.querySelector('.seta');
  if(conteudo.style.display==='none'){
    conteudo.style.display='block';
    if(seta)seta.textContent='▲';
  }else{
    conteudo.style.display='none';
    if(seta)seta.textContent='▼';
  }
};

// ======================================================
// SELETOR DE PERFIS
// ======================================================
function renderPerfilSelector(todos){
  const sel=document.getElementById('pais-perfil-sel');
  if(!sel)return;
  if(!todos||todos.length<=1){sel.innerHTML='';return;}
  const btns=todos.map(p=>{
    const ativo=p.key===_paisPerfilKey?'ativo':'';
    const em=(typeof CHARS!=='undefined'&&CHARS[p.data.charIndex])?CHARS[p.data.charIndex].emoji:'🧙‍♂️';
    return`<button class="pais-pf-btn ${ativo}" onclick="paisSelecionarPerfil('${p.key}')">${em} ${p.data.nome}</button>`;
  }).join('');
  sel.innerHTML=`<div style="padding:4px 0 8px"><div style="font-size:.65rem;font-weight:700;color:#888;margin-bottom:6px">VISUALIZANDO:</div>
    <div class="pais-pf-sel">${btns}</div></div>`;
}

window.paisSelecionarPerfil=function(k){
  _paisPerfilKey=k;renderPainelPais();
};

// ======================================================
// SEÇÃO: RESUMO
// ======================================================
function renderStats(perfil){
  if(!perfil)return`<p style="font-size:.8rem;color:#aaa;text-align:center">Nenhum jogador selecionado.</p>`;
  const mundos=(perfil.worldsDone||[]).length;
  const estrelas=perfil.totalStars||0;
  const xp=perfil.xp||0;
  const rec=perfil.streakRecord||0;
  const sessoes=perfil.sessoes||[];
  const minTotal=Math.round(sessoes.reduce((a,s)=>a+(s.dur||0),0)/60000);
  const diasUnicos=new Set(sessoes.map(s=>new Date(s.ts).toISOString().slice(0,10))).size;
  return`
  <div class="stat-grid-pais">
    <div class="stat-card-pais"><div class="stat-val-pais">${mundos}/9</div><div class="stat-lbl-pais">Mundos completos</div></div>
    <div class="stat-card-pais"><div class="stat-val-pais">${estrelas} ⭐</div><div class="stat-lbl-pais">Estrelas ganhas</div></div>
    <div class="stat-card-pais"><div class="stat-val-pais">${xp} XP</div><div class="stat-lbl-pais">XP total</div></div>
    <div class="stat-card-pais"><div class="stat-val-pais">${rec} 🔥</div><div class="stat-lbl-pais">Recorde de sequência</div></div>
    <div class="stat-card-pais"><div class="stat-val-pais">${minTotal}min</div><div class="stat-lbl-pais">Tempo total jogado</div></div>
    <div class="stat-card-pais"><div class="stat-val-pais">${diasUnicos}</div><div class="stat-lbl-pais">Dias jogados</div></div>
  </div>`;
}

// ======================================================
// SEÇÃO: MAPA DE CALOR
// ======================================================
function renderHeatMap(perfil){
  if(!perfil)return`<p style="font-size:.8rem;color:#aaa;text-align:center">—</p>`;
  const sessoes=perfil.sessoes||[];
  // Mapa dia → contagem de sessões
  const mapa={};
  sessoes.forEach(s=>{
    const d=new Date(s.ts).toISOString().slice(0,10);
    mapa[d]=(mapa[d]||0)+1;
  });

  // Gerar últimas 4 semanas (28 dias), alinhado a domingo
  const hoje=new Date();hoje.setHours(0,0,0,0);
  // Voltar até a última domingo
  const diaSem=hoje.getDay(); // 0=Dom
  const inicioGrid=new Date(hoje);
  inicioGrid.setDate(hoje.getDate()-diaSem-21); // 4 semanas atrás, domingo

  const semanas=[];
  for(let s=0;s<4;s++){
    const dias=[];
    for(let d=0;d<7;d++){
      const data=new Date(inicioGrid);
      data.setDate(inicioGrid.getDate()+s*7+d);
      const key=data.toISOString().slice(0,10);
      const cnt=mapa[key]||0;
      const nivel=cnt===0?0:cnt===1?1:cnt===2?2:3;
      const futuro=data>hoje;
      dias.push({key,cnt,nivel:futuro?-1:nivel,data});
    }
    semanas.push(dias);
  }

  const labels=['D','S','T','Q','Q','S','S'];
  const labelHtml=labels.map(l=>`<div class="heatmap-dia-label">${l}</div>`).join('');
  const semanasHtml=semanas.map(dias=>{
    const celulas=dias.map(d=>{
      if(d.nivel===-1)return`<div class="heatmap-celula nivel-0" style="opacity:.3" title=""></div>`;
      const tip=`${d.key}: ${d.cnt} ${d.cnt===1?'sessão':'sessões'}`;
      return`<div class="heatmap-celula nivel-${d.nivel}" title="${tip}"></div>`;
    }).join('');
    return`<div class="heatmap-semana">${celulas}</div>`;
  }).join('');

  // Quantos dias jogou nessa semana
  const inicioSemana=new Date(hoje);inicioSemana.setDate(hoje.getDate()-diaSem);
  const diasSemana=new Set();
  sessoes.forEach(s=>{
    const d=new Date(s.ts);
    if(d>=inicioSemana)diasSemana.add(d.toISOString().slice(0,10));
  });

  return`
  <div style="font-size:.72rem;font-weight:700;color:#555;margin-bottom:8px">
    Esta semana: <span style="color:#16a34a;font-weight:900">${diasSemana.size} dia${diasSemana.size!==1?'s':''} jogado${diasSemana.size!==1?'s':''}</span>
  </div>
  <div>
    <div class="heatmap-dias">${labelHtml}</div>
    <div class="heatmap-grid">${semanasHtml}</div>
  </div>
  <div class="heatmap-legenda">
    Menos <span class="nivel-0" style="background:#e8e8f0"></span>
    <span style="background:#b3f0d4"></span>
    <span style="background:#4ade80"></span>
    <span style="background:#16a34a"></span> Mais
  </div>`;
}

// ======================================================
// SEÇÃO: GRÁFICO DE EVOLUÇÃO DE XP
// ======================================================
function renderXPChart(perfil){
  if(!perfil)return`<p style="font-size:.8rem;color:#aaa;text-align:center">—</p>`;
  const xpDiario=perfil.xpDiario||{};
  const hoje=new Date();
  const dias=[];
  for(let i=6;i>=0;i--){
    const d=new Date(hoje);d.setDate(hoje.getDate()-i);
    const key=d.toISOString().slice(0,10);
    const label=d.toLocaleDateString('pt-BR',{weekday:'short'}).replace('.','').slice(0,3);
    dias.push({key,label,xp:xpDiario[key]||0});
  }
  const maxXP=Math.max(...dias.map(d=>d.xp),1);
  const totalSemana=dias.reduce((a,d)=>a+d.xp,0);
  if(totalSemana===0){
    return`<div class="xp-chart-zero">Nenhum XP ganho nos últimos 7 dias.<br>Que tal jogar hoje?</div>`;
  }
  const barras=dias.map(d=>{
    const h=d.xp>0?Math.max(6,Math.round((d.xp/maxXP)*68)):0;
    const cor=d.xp>0?'':'background:#e8e8f0;';
    return`
    <div class="xp-chart-bar-wrap">
      <div class="xp-chart-bar" data-xp="${d.xp}" style="height:${h}px;${cor}"></div>
      <div class="xp-chart-label">${d.label}</div>
    </div>`;
  }).join('');
  return`
  <div style="font-size:.72rem;font-weight:700;color:#555;margin-bottom:8px">
    XP ganho nos últimos 7 dias: <span style="color:#7B2FBE;font-weight:900">+${totalSemana} XP</span>
  </div>
  <div class="xp-chart">
    ${barras}
  </div>`;
}

// ======================================================
// SEÇÃO: COMPARATIVO DE EVOLUÇÃO
// ======================================================
function calcAccuracyPeriodo(respostas,de,ate){
  let total=0,certas=0;
  Object.entries(respostas||{}).forEach(([k,arr])=>{
    (arr||[]).forEach(r=>{
      if(r.ts>=de&&r.ts<=ate){total++;if(r.ok)certas++;}
    });
  });
  return total>0?Math.round((certas/total)*100):null;
}

function calcAccuracyTabuada(arr,de,ate){
  let total=0,certas=0;
  (arr||[]).forEach(r=>{
    if(r.ts>=de&&r.ts<=ate){total++;if(r.ok)certas++;}
  });
  return total>0?{pct:Math.round((certas/total)*100),total}:null;
}

function renderComparativo(perfil){
  if(!perfil||!perfil.respostas)return`<p class="comp-vazio">Jogue algumas rodadas para ver comparativos.</p>`;
  const agora=Date.now();
  const semAtual ={de:agora-7*864e5,  ate:agora};
  const semAnterior={de:agora-14*864e5,ate:agora-7*864e5};

  const MULTS=[2,3,4,5,6,7,8,9,10];
  let html='',temDados=false;

  MULTS.forEach(m=>{
    // Juntar todas as respostas desta tabuada
    const arr=[];
    for(let f=1;f<=10;f++){
      const chave=`${m}x${f}`;
      if(perfil.respostas[chave])arr.push(...perfil.respostas[chave]);
    }
    if(!arr.length)return;
    const atual=calcAccuracyTabuada(arr,semAtual.de,semAtual.ate);
    const ant  =calcAccuracyTabuada(arr,semAnterior.de,semAnterior.ate);
    if(!atual)return;
    temDados=true;
    let seta='→',cor='same',msg='Estável';
    if(ant&&atual.pct>ant.pct+5){seta='↑';cor='up';msg='Melhorando!';}
    else if(ant&&atual.pct<ant.pct-5){seta='↓';cor='down';msg='Atenção';}
    const antTxt=ant?`${ant.pct}%`:'—';
    html+=`
    <div class="comp-row">
      <div class="comp-mult">×${m}</div>
      <div class="comp-barra-wrap">
        <div class="comp-pcts">
          <span class="comp-pct-old">${antTxt}</span>
          <span style="color:#ccc">→</span>
          <span class="comp-pct-new">${atual.pct}%</span>
          <span class="comp-seta ${cor}">${seta} ${msg}</span>
        </div>
      </div>
    </div>`;
  });
  return temDados?html:`<p class="comp-vazio">Jogue mais rodadas para ver a evolução por semana.</p>`;
}

// ======================================================
// SEÇÃO: TEMPO MÉDIO DE RESPOSTA
// ======================================================
function renderTempos(perfil){
  if(!perfil||!perfil.respostas)return`<p style="font-size:.78rem;color:#aaa;text-align:center">Nenhum dado ainda.</p>`;
  const MULTS=[2,3,4,5,6,7,8,9,10];
  let html='',temDados=false;
  MULTS.forEach(m=>{
    let totalMs=0,count=0;
    for(let f=1;f<=10;f++){
      const arr=perfil.respostas[`${m}x${f}`]||[];
      // Últimas 20 respostas da tabuada
      arr.slice(-20).forEach(r=>{if(r.ms>0){totalMs+=r.ms;count++;}});
    }
    if(!count)return;
    temDados=true;
    const media=Math.round(totalMs/count/100)/10; // em segundos (1 casa decimal)
    const lento=media>8;
    html+=`
    <div class="tempo-row">
      <div class="tempo-mult">×${m}</div>
      <div style="flex:1"></div>
      <span class="tempo-val ${lento?'lento':'ok'}">${media}s</span>
      ${lento?`<span class="tempo-aviso">⚠️ hesitação</span>`:''}
    </div>`;
  });
  return temDados?html:`<p style="font-size:.78rem;color:#aaa;text-align:center">Jogue alguns rounds para ver os tempos.</p>`;
}

// ======================================================
// SEÇÃO: ERROS PERSISTENTES
// ======================================================
function renderErros(perfil){
  if(!perfil||!perfil.erros)return`<div class="erros-vazio">✅ Nenhuma conta problemática identificada.</div>`;
  const erros=Object.entries(perfil.erros).filter(([,c])=>c>=3).sort(([,a],[,b])=>b-a);
  if(!erros.length)return`<div class="erros-vazio">✅ Ótimo! Nenhuma conta com erros recorrentes.</div>`;
  const chips=erros.map(([k,c])=>
    `<span class="erro-chip">${k.replace('x','×')} (${c}×)</span>`
  ).join('');
  return`
  <p style="font-size:.75rem;color:#555;margin-bottom:8px;line-height:1.5">
    Contas erradas 3 ou mais vezes. Reforce em casa com jogos e exemplos do dia a dia:
  </p>
  <div>${chips}</div>`;
}

// ======================================================
// SEÇÃO: META SEMANAL
// ======================================================
function renderMeta(perfil){
  const meta=_paisPrefs;

  // Calcular progresso desta semana
  const hoje=new Date();hoje.setHours(0,0,0,0);
  const diaSem=hoje.getDay();
  const inicioSemana=new Date(hoje);inicioSemana.setDate(hoje.getDate()-diaSem);
  const sessoes=(perfil&&perfil.sessoes)||[];
  const sessSemana=sessoes.filter(s=>new Date(s.ts)>=inicioSemana);
  const diasJogados=new Set(sessSemana.map(s=>new Date(s.ts).toISOString().slice(0,10))).size;
  const minJogados =Math.round(sessSemana.reduce((a,s)=>a+(s.dur||0),0)/60000);

  const pctDias =Math.min(100,Math.round((diasJogados/(meta.goalDias||5))*100));
  const pctMin  =Math.min(100,Math.round((minJogados/(meta.goalMinutos||15))*100));

  const okDias=diasJogados>=(meta.goalDias||5);
  const okMin =minJogados>=(meta.goalMinutos||15);

  return`
  <div class="meta-form">
    <div class="meta-row">
      <div class="meta-lbl">Dias por semana</div>
      <div class="meta-controle">
        <input class="meta-num" type="number" id="meta-dias-in" min="1" max="7"
          value="${meta.goalDias||5}" onchange="salvarMeta()">
        <span style="font-size:.75rem;color:#888">dias</span>
      </div>
    </div>
    <div class="meta-row">
      <div class="meta-lbl">Minutos por sessão</div>
      <div class="meta-controle">
        <input class="meta-num" type="number" id="meta-min-in" min="5" max="120"
          value="${meta.goalMinutos||15}" onchange="salvarMeta()">
        <span style="font-size:.75rem;color:#888">min</span>
      </div>
    </div>
  </div>
  <div class="meta-progresso">
    <div class="meta-prog-titulo">📅 Progresso desta semana</div>
    <div class="meta-prog-row">
      <span>Dias jogados</span>
      <span style="font-weight:900;color:${okDias?'#16a34a':'#7B2FBE'}">${diasJogados}/${meta.goalDias||5} ${okDias?'✅':''}</span>
    </div>
    <div class="meta-prog-barra"><div class="meta-prog-fill" style="width:${pctDias}%"></div></div>
    <div class="meta-prog-row" style="margin-top:8px">
      <span>Minutos (sessão mais longa)</span>
      <span style="font-weight:900;color:${okMin?'#16a34a':'#7B2FBE'}">${minJogados}min ${okMin?'✅':''}</span>
    </div>
    <div class="meta-prog-barra"><div class="meta-prog-fill" style="width:${pctMin}%"></div></div>
  </div>`;
}

window.salvarMeta=function(){
  const d=document.getElementById('meta-dias-in');
  const m=document.getElementById('meta-min-in');
  if(d)_paisPrefs.goalDias=Math.max(1,Math.min(7,parseInt(d.value)||5));
  if(m)_paisPrefs.goalMinutos=Math.max(5,Math.min(120,parseInt(m.value)||15));
  salvarPrefs();
};

// ======================================================
// SEÇÃO: RECOMENDAÇÃO AUTOMÁTICA
// ======================================================
function renderRecomendacao(perfil){
  if(!perfil)return`<div class="rec-card"><p class="rec-texto">Selecione um perfil para ver a recomendação.</p></div>`;

  const msgs=[];
  const sessoes=perfil.sessoes||[];
  const agora=Date.now();

  // Taxa geral de acerto
  let total=0,certas=0;
  Object.values(perfil.respostas||{}).forEach(arr=>
    (arr||[]).forEach(r=>{total++;if(r.ok)certas++;})
  );
  const acc=total>0?Math.round(certas/total*100):null;

  // Pior tabuada
  const MULTS=[2,3,4,5,6,7,8,9,10];
  let piorMult=null,piorAcc=101;
  MULTS.forEach(m=>{
    let t=0,c=0;
    for(let f=1;f<=10;f++){
      (perfil.respostas[`${m}x${f}`]||[]).forEach(r=>{t++;if(r.ok)c++;});
    }
    if(t>=5){const a=Math.round(c/t*100);if(a<piorAcc){piorAcc=a;piorMult=m;}}
  });

  // Dias sem jogar
  const ultSessao=sessoes.length?Math.max(...sessoes.map(s=>s.ts)):0;
  const diasSemJogar=ultSessao?Math.floor((agora-ultSessao)/864e5):999;

  // Meta da semana
  const hoje=new Date();hoje.setHours(0,0,0,0);
  const inicioSem=new Date(hoje);inicioSem.setDate(hoje.getDate()-hoje.getDay());
  const sessSem=sessoes.filter(s=>new Date(s.ts)>=inicioSem);
  const diasSem=new Set(sessSem.map(s=>new Date(s.ts).toISOString().slice(0,10))).size;
  const metaCumprida=diasSem>=(_paisPrefs.goalDias||5);

  // Gerar recomendações
  if(diasSemJogar>=3&&diasSemJogar<999){
    msgs.push(`📅 ${perfil.nome} não joga há <span class="rec-destaque">${diasSemJogar} dias</span>. Que tal retomar hoje? A sequência estava ótima!`);
  }
  if(acc!==null&&acc>80){
    msgs.push(`🌟 <span class="rec-destaque">Excelente!</span> ${perfil.nome} acerta ${acc}% das contas — está dominando a tabuada!`);
  }
  if(piorMult&&piorAcc<50){
    msgs.push(`📖 Sugerimos praticar a tabuada do <span class="rec-destaque">×${piorMult}</span> em casa — taxa de acerto atual: ${piorAcc}%.`);
  }
  if(metaCumprida){
    msgs.push(`🏆 <span class="rec-destaque">Meta da semana atingida!</span> ${diasSem} dias jogados. Considere aumentar o desafio.`);
  }
  if(acc!==null&&acc>=50&&acc<=80&&piorMult){
    msgs.push(`💪 ${perfil.nome} está progredindo bem! Foque na tabuada do ×${piorMult} para alcançar excelência.`);
  }
  if(!msgs.length){
    msgs.push(`👋 Continue jogando para ver recomendações personalizadas aqui!`);
  }

  return`<div class="rec-card">${msgs.map(m=>`<p class="rec-texto">${m}</p>`).join('')}</div>`;
}

// ======================================================
// SEÇÃO: DICAS
// ======================================================
function renderDicas(){
  const dicas=[
    {t:'🕐 Sessões curtas',b:'Sessões de 10-15 min são mais eficazes. O cérebro infantil absorve melhor com pausas regulares.'},
    {t:'🎯 Revisão espaçada',b:'Revisar um mundo já concluído uma vez por semana reforça a memória de longo prazo.'},
    {t:'🏆 Comemore os acertos',b:'Elogios específicos ("você memorizou o 7×8!") motivam mais do que elogios genéricos.'},
    {t:'🔢 Conecte ao cotidiano',b:'Pergunte multiplicações em situações reais: supermercado, jogos, receitas de culinária.'},
    {t:'📱 Limite de tela saudável',b:'Use a meta semanal para criar uma rotina consistente sem excesso de tempo de tela.'},
  ];
  return dicas.map(d=>`<div class="dica-card"><div class="dica-titulo">${d.t}</div><div class="dica-body">${d.b}</div></div>`).join('');
}

// ======================================================
// SEÇÃO: CONFIGURAÇÕES
// ======================================================
function renderConfig(){
  return`
  <div style="display:flex;flex-direction:column;gap:10px">
    <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f0f0f0">
      <div>
        <div style="font-size:.8rem;font-weight:700;color:#2d2d4e">Som do jogo</div>
        <div style="font-size:.65rem;color:#999">Efeitos sonoros</div>
      </div>
      <div style="display:flex;gap:6px">
        <button style="background:${_paisPrefs.soundEnabled?'#7B2FBE':'#f0f0f0'};color:${_paisPrefs.soundEnabled?'#fff':'#888'};border:1px solid ${_paisPrefs.soundEnabled?'#7B2FBE':'#ddd'};border-radius:8px;padding:6px 12px;font-size:.7rem;font-weight:700;cursor:pointer" onclick="toggleConfigPref('soundEnabled',true)">Ativo</button>
        <button style="background:${!_paisPrefs.soundEnabled?'#7B2FBE':'#f0f0f0'};color:${!_paisPrefs.soundEnabled?'#fff':'#888'};border:1px solid ${!_paisPrefs.soundEnabled?'#7B2FBE':'#ddd'};border-radius:8px;padding:6px 12px;font-size:.7rem;font-weight:700;cursor:pointer" onclick="toggleConfigPref('soundEnabled',false)">Mudo</button>
      </div>
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f0f0f0">
      <div>
        <div style="font-size:.8rem;font-weight:700;color:#2d2d4e">Dificuldade do timer</div>
        <div style="font-size:.65rem;color:#999">Tempo para responder</div>
      </div>
      <div style="display:flex;gap:6px">
        ${['easy','normal','hard'].map(d=>{
          const labels={easy:'Fácil',normal:'Normal',hard:'Difícil'};
          const ativo=_paisPrefs.timerDifficulty===d;
          return`<button style="background:${ativo?'#7B2FBE':'#f0f0f0'};color:${ativo?'#fff':'#888'};border:1px solid ${ativo?'#7B2FBE':'#ddd'};border-radius:8px;padding:6px 10px;font-size:.68rem;font-weight:700;cursor:pointer" onclick="setConfigPref('timerDifficulty','${d}')">${labels[d]}</button>`;
        }).join('')}
      </div>
    </div>
    <button class="btn-pais btn-pais-secundario" onclick="changePIN()">🔐 Trocar PIN do painel</button>
  </div>`;
}

window.toggleConfigPref=function(k,v){_paisPrefs[k]=v;salvarPrefs();renderPainelPais();};
window.setConfigPref  =function(k,v){_paisPrefs[k]=v;salvarPrefs();renderPainelPais();};

// ======================================================
// EXPORTAR RELATÓRIO
// ======================================================
window.exportarRelatorio=function(){
  carregarPrefs();
  const todos=window.pfGetAll?window.pfGetAll():[];
  if(!_paisPerfilKey&&todos.length>0)_paisPerfilKey=todos[0].key;
  const perfil=_paisPerfilKey&&window.pfGetKey?window.pfGetKey(_paisPerfilKey):null;
  if(!perfil){alert('Selecione um perfil para exportar.');return;}

  const hoje=new Date().toLocaleDateString('pt-BR');
  let txt=`===================================\n`;
  txt+=`RELATÓRIO — LORE KIDS: MATH\n`;
  txt+=`Gerado em: ${hoje}\n`;
  txt+=`Jogador: ${perfil.nome}\n`;
  txt+=`===================================\n\n`;

  // Resumo
  txt+=`📊 RESUMO\n`;
  txt+=`• XP total: ${perfil.xp||0}\n`;
  txt+=`• Mundos completos: ${(perfil.worldsDone||[]).length}/9\n`;
  txt+=`• Estrelas: ${perfil.totalStars||0}/27\n`;
  txt+=`• Recorde de sequência: ${perfil.streakRecord||0}\n\n`;

  // Acurácia por tabuada
  txt+=`🎯 ACURÁCIA POR TABUADA\n`;
  [2,3,4,5,6,7,8,9,10].forEach(m=>{
    let t=0,c=0;
    for(let f=1;f<=10;f++){
      (perfil.respostas&&perfil.respostas[`${m}x${f}`]||[]).forEach(r=>{t++;if(r.ok)c++;});
    }
    if(t>0)txt+=`• ×${m}: ${Math.round(c/t*100)}% (${t} respostas)\n`;
  });

  // Erros persistentes
  const erros=Object.entries(perfil.erros||{}).filter(([,c])=>c>=3).sort(([,a],[,b])=>b-a);
  if(erros.length){
    txt+=`\n⚠️ CONTAS PARA REFORÇAR EM CASA\n`;
    erros.forEach(([k,c])=>txt+=`• ${k.replace('x','×')} (errada ${c} vezes)\n`);
  }

  // Frequência
  const sessoes=perfil.sessoes||[];
  const diasUnicos=new Set(sessoes.map(s=>new Date(s.ts).toISOString().slice(0,10))).size;
  const minTotal=Math.round(sessoes.reduce((a,s)=>a+(s.dur||0),0)/60000);
  txt+=`\n📅 FREQUÊNCIA\n`;
  txt+=`• Total de dias jogados: ${diasUnicos}\n`;
  txt+=`• Tempo total: ${minTotal} minutos\n\n`;

  // Recomendação
  txt+=`💡 RECOMENDAÇÃO\n`;
  const recEl=document.getElementById('pais-body-rec');
  const recTexto=recEl?recEl.innerText.replace(/\n+/g,'\n').trim():'—';
  txt+=recTexto+'\n\n';
  txt+=`===================================\n`;
  txt+=`Lore Kids: Math — lorekids.app\n`;

  // Mostrar em modal para copiar
  const m=document.createElement('div');m.className='modal-overlay';
  m.style.cssText='background:rgba(0,0,0,.85);z-index:3000';
  m.innerHTML=`<div class="modal-box" style="max-width:340px;background:#1A1040;border-color:var(--neon-green)">
    <div class="modal-title" style="color:var(--neon-green)">📄 RELATÓRIO GERADO</div>
    <p style="font-size:.72rem;color:rgba(255,255,255,.6);margin-bottom:8px">Selecione o texto abaixo e copie (Ctrl+C):</p>
    <textarea class="export-area" id="export-txt" readonly>${txt}</textarea>
    <button class="btn btn-success" style="margin-top:8px" onclick="copiarRelatorio()">📋 Copiar tudo</button>
    <button class="btn btn-secondary" style="margin-top:4px" onclick="this.closest('.modal-overlay').remove()">← Fechar</button>
  </div>`;
  document.body.appendChild(m);
  setTimeout(()=>{const ta=document.getElementById('export-txt');if(ta)ta.select();},200);
};

window.copiarRelatorio=function(){
  const ta=document.getElementById('export-txt');
  if(!ta)return;
  ta.select();
  try{
    document.execCommand('copy');
    const btn=ta.nextElementSibling;
    if(btn){btn.textContent='✅ Copiado!';setTimeout(()=>btn.textContent='📋 Copiar tudo',1500);}
  }catch(e){
    navigator.clipboard&&navigator.clipboard.writeText(ta.value);
  }
};

// ======================================================
// INIT
// ======================================================
carregarPrefs();
