// ======================================================
// MODO DUELO — 2 Jogadores (modo-duelo.js)
// ======================================================

const DUELO_CSS = `
#screen-duelo-setup,#screen-duelo-game,#screen-duelo-result{
  gap:14px;background:radial-gradient(ellipse at center,#1A1040 0%,#0D0B1E 100%);}
.duelo-players{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:8px;}
.duelo-player-setup{background:rgba(255,255,255,.05);border:2px solid rgba(255,255,255,.15);
  border-radius:14px;padding:14px;text-align:center;}
.duelo-player-setup.p1{border-color:rgba(0,255,136,.3);}
.duelo-player-setup.p2{border-color:rgba(0,136,255,.3);}
.duelo-label{font-family:'Press Start 2P',monospace;font-size:.52rem;margin-bottom:8px;}
.duelo-label.p1{color:#00FF88;}
.duelo-label.p2{color:#0088FF;}
.duelo-name-in{width:100%;padding:9px;border:1px solid rgba(255,255,255,.2);border-radius:9px;
  background:rgba(255,255,255,.07);color:#fff;font-family:'Nunito',sans-serif;
  font-size:.9rem;font-weight:700;text-align:center;outline:none;}
.duelo-char-mini{display:flex;justify-content:center;gap:6px;margin-top:8px;flex-wrap:wrap;}
.dcm{font-size:1.5rem;cursor:pointer;padding:4px;border-radius:8px;
  border:2px solid transparent;transition:all .15s;}
.dcm.sel{border-color:var(--neon-gold);background:rgba(255,215,0,.15);transform:scale(1.1);}
.duelo-turn-banner{text-align:center;padding:10px;border-radius:12px;
  font-family:'Press Start 2P',monospace;font-size:.6rem;line-height:1.8;}
.duelo-turn-banner.p1{background:rgba(0,255,136,.12);border:1px solid rgba(0,255,136,.3);color:#00FF88;}
.duelo-turn-banner.p2{background:rgba(0,136,255,.12);border:1px solid rgba(0,136,255,.3);color:#0088FF;}
.duelo-scores{display:grid;grid-template-columns:1fr 1fr;gap:8px;}
.duelo-score-card{border-radius:12px;padding:10px;text-align:center;}
.duelo-score-card.p1{background:rgba(0,255,136,.08);border:2px solid rgba(0,255,136,.25);}
.duelo-score-card.p2{background:rgba(0,136,255,.08);border:2px solid rgba(0,136,255,.25);}
.ds-name{font-size:.75rem;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.ds-pts{font-family:'Press Start 2P',monospace;font-size:.8rem;}
.ds-pts.p1{color:#00FF88;}
.ds-pts.p2{color:#0088FF;}
.duelo-q-card{background:rgba(255,255,255,.05);border:2px solid rgba(255,255,255,.14);
  border-radius:18px;padding:20px;text-align:center;}
.duelo-opts{display:grid;grid-template-columns:1fr 1fr;gap:9px;}
.d-opt{background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.2);
  border-radius:13px;padding:17px 6px;font-family:'Press Start 2P',monospace;
  font-size:.95rem;color:#fff;cursor:pointer;transition:all .15s;}
.d-opt:hover:not(:disabled){background:rgba(255,255,255,.15);border-color:var(--neon-gold);}
.d-opt.correct{background:rgba(0,255,136,.2);border-color:#00FF88;}
.d-opt.wrong{background:rgba(255,0,68,.2);border-color:#FF0044;}
.duelo-winner-card{background:rgba(255,215,0,.08);border:2px solid var(--neon-gold);
  border-radius:16px;padding:20px;text-align:center;}
.duelo-final-scores{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;}
.dfs-card{border-radius:12px;padding:14px;text-align:center;}
.dfs-card.p1{background:rgba(0,255,136,.08);border:2px solid rgba(0,255,136,.4);}
.dfs-card.p2{background:rgba(0,136,255,.08);border:2px solid rgba(0,136,255,.4);}
.dfs-name{font-size:.8rem;font-weight:900;}
.dfs-score{font-family:'Press Start 2P',monospace;font-size:1.1rem;margin:5px 0;}
.dfs-score.p1{color:#00FF88;}
.dfs-score.p2{color:#0088FF;}
.dfs-acc{font-size:.7rem;opacity:.7;}
`;

(function injectDuelCSS() {
  const style = document.createElement('style');
  style.textContent = DUELO_CSS;
  document.head.appendChild(style);
})();

// ---- HTML das telas injetadas no #app ----
function injectDuelScreens() {
  if (document.getElementById('screen-duelo-setup')) return;

  const setupHTML = `
  <section class="screen" id="screen-duelo-setup">
    <div class="section-title" style="margin-top:10px">⚔️ MODO DUELO</div>
    <p style="text-align:center;font-size:.8rem;color:rgba(255,255,255,.5);line-height:1.6">
      Dois jogadores, um dispositivo — quem acerta mais?
    </p>
    <div class="duelo-players">
      <div class="duelo-player-setup p1">
        <div class="duelo-label p1">JOGADOR 1</div>
        <input class="duelo-name-in" id="d-p1-name" placeholder="Nome P1" maxlength="12">
        <div class="duelo-char-mini" id="d-p1-chars"></div>
      </div>
      <div class="duelo-player-setup p2">
        <div class="duelo-label p2">JOGADOR 2</div>
        <input class="duelo-name-in" id="d-p2-name" placeholder="Nome P2" maxlength="12">
        <div class="duelo-char-mini" id="d-p2-chars"></div>
      </div>
    </div>
    <div>
      <div class="section-title" style="font-size:.52rem;margin-bottom:8px">TABUADA</div>
      <div id="d-mult-btns" style="display:flex;flex-wrap:wrap;gap:7px;justify-content:center"></div>
    </div>
    <div>
      <div class="section-title" style="font-size:.52rem;margin-bottom:8px">ROUNDS</div>
      <div id="d-rounds-btns" style="display:flex;gap:8px;justify-content:center"></div>
    </div>
    <div class="mt-auto">
      <button class="btn btn-success" onclick="startDuelo()">⚔️ Batalhar!</button>
      <button class="btn btn-secondary" onclick="showScreen('screen-start')">← Voltar</button>
    </div>
  </section>`;

  const gameHTML = `
  <section class="screen" id="screen-duelo-game">
    <div class="duelo-scores">
      <div class="duelo-score-card p1">
        <div class="ds-name" id="d-s1-name">P1</div>
        <div class="ds-pts p1" id="d-s1-pts">0</div>
      </div>
      <div class="duelo-score-card p2">
        <div class="ds-name" id="d-s2-name">P2</div>
        <div class="ds-pts p2" id="d-s2-pts">0</div>
      </div>
    </div>
    <div class="duelo-turn-banner" id="d-turn-banner">VEZ DE P1</div>
    <div class="prog-bar-wrap"><div class="prog-bar-fill" id="d-prog-bar" style="width:0%"></div></div>
    <div class="prog-text" id="d-prog-text">Round 1</div>
    <div class="timer-wrap"><div class="timer-fill" id="d-timer-fill" style="width:100%"></div></div>
    <div class="timer-text" id="d-timer-text">⏱️ 10s</div>
    <div class="duelo-q-card">
      <div style="font-size:2.4rem" id="d-q-char">🧙‍♂️</div>
      <div class="question-text" id="d-q-text">? × ? = ?</div>
    </div>
    <div class="duelo-opts" id="d-opts"></div>
  </section>`;

  const resultHTML = `
  <section class="screen" id="screen-duelo-result">
    <div class="section-title" style="margin-top:10px">🏆 RESULTADO</div>
    <div class="duelo-winner-card" id="d-winner-card">
      <div style="font-size:3rem" id="d-winner-emoji">🏆</div>
      <div style="font-family:'Press Start 2P',monospace;font-size:.7rem;color:var(--neon-gold);margin-top:8px;line-height:1.9" id="d-winner-text">VENCEDOR!</div>
    </div>
    <div class="duelo-final-scores" id="d-final-scores"></div>
    <div style="width:100%;max-width:300px">
      <button class="btn btn-primary" onclick="rematchDuelo()">🔄 Revanche!</button>
      <button class="btn btn-secondary" onclick="showScreen('screen-duelo-setup')">⚙️ Nova Config</button>
      <button class="btn btn-secondary" onclick="showScreen('screen-start')">🏠 Início</button>
    </div>
  </section>`;

  document.getElementById('app').insertAdjacentHTML('beforeend', setupHTML + gameHTML + resultHTML);
}

// ---- Estado do duelo ----
const DS = {
  p1: { name: 'Jogador 1', charIdx: 0, score: 0, correct: 0, total: 0 },
  p2: { name: 'Jogador 2', charIdx: 2, score: 0, correct: 0, total: 0 },
  mult: 2, rounds: 5,
  questions: [], currentRound: 0, currentTurn: 1,
  timerInt: null, timerSec: 10,
  p1SelChar: 0, p2SelChar: 2,
};

function openDuelo() {
  injectDuelScreens();
  buildDuelSetup();
  showScreen('screen-duelo-setup');
}

function buildDuelSetup() {
  // Chars P1
  const p1c = document.getElementById('d-p1-chars');
  const p2c = document.getElementById('d-p2-chars');
  if (!p1c || !p2c) return;

  const charEmojis = ['🧙‍♂️', '🧙‍♀️', '⚔️', '🛡️', '🏹', '🧝‍♀️'];
  p1c.innerHTML = charEmojis.map((e, i) =>
    `<span class="dcm ${i === DS.p1SelChar ? 'sel' : ''}" onclick="duelPickChar(1,${i})">${e}</span>`
  ).join('');
  p2c.innerHTML = charEmojis.map((e, i) =>
    `<span class="dcm ${i === DS.p2SelChar ? 'sel' : ''}" onclick="duelPickChar(2,${i})">${e}</span>`
  ).join('');

  // Mult buttons
  const mb = document.getElementById('d-mult-btns');
  if (mb) {
    mb.innerHTML = [2,3,4,5,6,7,8,9,10].map(m =>
      `<button onclick="duelSetMult(${m})" id="d-mb-${m}" style="
        background:${DS.mult===m?'rgba(255,215,0,.2)':'rgba(255,255,255,.06)'};
        border:2px solid ${DS.mult===m?'var(--neon-gold)':'rgba(255,255,255,.2)'};
        color:#fff;border-radius:9px;padding:8px 13px;font-family:'Press Start 2P',monospace;
        font-size:.55rem;cursor:pointer">×${m}</button>`
    ).join('');
  }

  // Rounds buttons
  const rb = document.getElementById('d-rounds-btns');
  if (rb) {
    rb.innerHTML = [5, 10, 15].map(r =>
      `<button onclick="duelSetRounds(${r})" id="d-rb-${r}" style="
        background:${DS.rounds===r?'rgba(255,215,0,.2)':'rgba(255,255,255,.06)'};
        border:2px solid ${DS.rounds===r?'var(--neon-gold)':'rgba(255,255,255,.2)'};
        color:#fff;border-radius:9px;padding:8px 16px;font-family:'Press Start 2P',monospace;
        font-size:.55rem;cursor:pointer">${r}</button>`
    ).join('');
  }
}

function duelPickChar(player, idx) {
  const charEmojis = ['🧙‍♂️', '🧙‍♀️', '⚔️', '🛡️', '🏹', '🧝‍♀️'];
  if (player === 1) {
    DS.p1SelChar = idx;
    document.querySelectorAll('#d-p1-chars .dcm').forEach((el, i) =>
      el.classList.toggle('sel', i === idx));
  } else {
    DS.p2SelChar = idx;
    document.querySelectorAll('#d-p2-chars .dcm').forEach((el, i) =>
      el.classList.toggle('sel', i === idx));
  }
}

function duelSetMult(m) {
  DS.mult = m;
  document.querySelectorAll('[id^="d-mb-"]').forEach(btn => {
    const bm = parseInt(btn.id.replace('d-mb-', ''));
    btn.style.background = bm === m ? 'rgba(255,215,0,.2)' : 'rgba(255,255,255,.06)';
    btn.style.borderColor = bm === m ? 'var(--neon-gold)' : 'rgba(255,255,255,.2)';
  });
}

function duelSetRounds(r) {
  DS.rounds = r;
  document.querySelectorAll('[id^="d-rb-"]').forEach(btn => {
    const br = parseInt(btn.id.replace('d-rb-', ''));
    btn.style.background = br === r ? 'rgba(255,215,0,.2)' : 'rgba(255,255,255,.06)';
    btn.style.borderColor = br === r ? 'var(--neon-gold)' : 'rgba(255,255,255,.2)';
  });
}

function genDuelQuestions(mult, n) {
  const factors = [];
  while (factors.length < n) {
    const f = Math.floor(Math.random() * 10) + 1;
    factors.push(f);
  }
  const charEmojis = ['🧙‍♂️', '🧙‍♀️', '⚔️', '🛡️', '🏹', '🧝‍♀️'];
  return factors.map(f => {
    const ans = mult * f;
    const wrongs = new Set();
    while (wrongs.size < 3) {
      const w = ans + (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 5) + 1);
      if (w > 0 && w !== ans) wrongs.add(w);
    }
    const opts = [ans, ...wrongs].sort(() => Math.random() - 0.5);
    return { mult, f, ans, opts };
  });
}

function startDuelo() {
  const charEmojis = ['🧙‍♂️', '🧙‍♀️', '⚔️', '🛡️', '🏹', '🧝‍♀️'];
  const n1 = document.getElementById('d-p1-name').value.trim() || 'Jogador 1';
  const n2 = document.getElementById('d-p2-name').value.trim() || 'Jogador 2';

  DS.p1 = { name: n1, charIdx: DS.p1SelChar, score: 0, correct: 0, total: 0 };
  DS.p2 = { name: n2, charIdx: DS.p2SelChar, score: 0, correct: 0, total: 0 };
  DS.questions = genDuelQuestions(DS.mult, DS.rounds * 2);
  DS.currentRound = 0;
  DS.currentTurn = 1;

  document.getElementById('d-s1-name').textContent = n1;
  document.getElementById('d-s2-name').textContent = n2;
  updateDuelScores();
  showScreen('screen-duelo-game');
  drawDuelQ();
}

function drawDuelQ() {
  const qIdx = DS.currentRound * 2 + (DS.currentTurn === 1 ? 0 : 1);
  if (qIdx >= DS.questions.length) { finishDuelo(); return; }
  const q = DS.questions[qIdx];
  const charEmojis = ['🧙‍♂️', '🧙‍♀️', '⚔️', '🛡️', '🏹', '🧝‍♀️'];
  const cur = DS.currentTurn === 1 ? DS.p1 : DS.p2;
  const col = DS.currentTurn === 1 ? '#00FF88' : '#0088FF';

  const banner = document.getElementById('d-turn-banner');
  banner.textContent = `VEZ DE ${cur.name.toUpperCase()}`;
  banner.className = `duelo-turn-banner p${DS.currentTurn}`;

  document.getElementById('d-q-char').textContent = charEmojis[cur.charIdx];
  document.getElementById('d-q-text').textContent = `${q.mult} × ${q.f} = ?`;
  document.getElementById('d-prog-text').textContent =
    `Round ${DS.currentRound + 1}/${DS.rounds}`;
  document.getElementById('d-prog-bar').style.width =
    `${(DS.currentRound / DS.rounds) * 100}%`;

  document.getElementById('d-opts').innerHTML = q.opts.map(o =>
    `<button class="d-opt" onclick="duelAnswer(${o})">${o}</button>`
  ).join('');

  startDuelTimer();
}

function startDuelTimer() {
  clearInterval(DS.timerInt);
  DS.timerSec = 10;
  tickDuelTimer();
  DS.timerInt = setInterval(() => {
    DS.timerSec -= 0.1;
    tickDuelTimer();
    if (DS.timerSec <= 0) { clearInterval(DS.timerInt); duelAnswer(null); }
  }, 100);
}

function tickDuelTimer() {
  const pct = Math.max(0, (DS.timerSec / 10) * 100);
  document.getElementById('d-timer-fill').style.width = pct + '%';
  document.getElementById('d-timer-text').textContent = `⏱️ ${Math.ceil(DS.timerSec)}s`;
  const danger = DS.timerSec <= 3;
  document.getElementById('d-timer-fill').classList.toggle('danger', danger);
}

function duelAnswer(val) {
  clearInterval(DS.timerInt);
  const qIdx = DS.currentRound * 2 + (DS.currentTurn === 1 ? 0 : 1);
  const q = DS.questions[qIdx];
  const cur = DS.currentTurn === 1 ? DS.p1 : DS.p2;
  const ok = val === q.ans;

  document.querySelectorAll('.d-opt').forEach(b => {
    b.disabled = true;
    const v = parseInt(b.textContent);
    if (v === q.ans) b.classList.add('correct');
    else if (v === val && !ok) b.classList.add('wrong');
  });

  cur.total++;
  if (ok) { cur.score++; cur.correct++; }
  updateDuelScores();

  setTimeout(() => {
    if (DS.currentTurn === 1) {
      DS.currentTurn = 2;
      drawDuelQ();
    } else {
      DS.currentRound++;
      DS.currentTurn = 1;
      if (DS.currentRound >= DS.rounds) finishDuelo();
      else drawDuelQ();
    }
  }, 800);
}

function updateDuelScores() {
  document.getElementById('d-s1-pts').textContent = `${DS.p1.score} pts`;
  document.getElementById('d-s2-pts').textContent = `${DS.p2.score} pts`;
}

function finishDuelo() {
  clearInterval(DS.timerInt);
  const charEmojis = ['🧙‍♂️', '🧙‍♀️', '⚔️', '🛡️', '🏹', '🧝‍♀️'];
  const { p1, p2 } = DS;
  const winnerCard = document.getElementById('d-winner-card');
  const winnerEmoji = document.getElementById('d-winner-emoji');
  const winnerText = document.getElementById('d-winner-text');

  if (p1.score > p2.score) {
    winnerEmoji.textContent = charEmojis[p1.charIdx];
    winnerText.textContent = `${p1.name.toUpperCase()} VENCEU!`;
    winnerCard.style.borderColor = '#00FF88';
  } else if (p2.score > p1.score) {
    winnerEmoji.textContent = charEmojis[p2.charIdx];
    winnerText.textContent = `${p2.name.toUpperCase()} VENCEU!`;
    winnerCard.style.borderColor = '#0088FF';
  } else {
    winnerEmoji.textContent = '🤝';
    winnerText.textContent = 'EMPATE ÉPICO!';
    winnerCard.style.borderColor = 'var(--neon-gold)';
  }

  const acc = p => p.total > 0 ? Math.round((p.correct / p.total) * 100) : 0;
  document.getElementById('d-final-scores').innerHTML = `
    <div class="dfs-card p1">
      <div style="font-size:1.8rem">${charEmojis[p1.charIdx]}</div>
      <div class="dfs-name">${p1.name}</div>
      <div class="dfs-score p1">${p1.score}</div>
      <div class="dfs-acc">${acc(p1)}% acertos</div>
    </div>
    <div class="dfs-card p2">
      <div style="font-size:1.8rem">${charEmojis[p2.charIdx]}</div>
      <div class="dfs-name">${p2.name}</div>
      <div class="dfs-score p2">${p2.score}</div>
      <div class="dfs-acc">${acc(p2)}% acertos</div>
    </div>`;

  showScreen('screen-duelo-result');
  if (typeof confetti === 'function') confetti(50);
}

function rematchDuelo() {
  DS.p1.score = 0; DS.p1.correct = 0; DS.p1.total = 0;
  DS.p2.score = 0; DS.p2.correct = 0; DS.p2.total = 0;
  DS.questions = genDuelQuestions(DS.mult, DS.rounds * 2);
  DS.currentRound = 0; DS.currentTurn = 1;
  updateDuelScores();
  showScreen('screen-duelo-game');
  drawDuelQ();
}
