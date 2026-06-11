// ======================================================
// MODO ESCOLA (modo-escola.js)
// ======================================================

const ESCOLA_CSS = `
#screen-escola-setup,#screen-escola-game,#screen-escola-report{
  gap:14px;background:radial-gradient(ellipse at top,#1A1040 0%,#0D0B1E 100%);}
.escola-class-card{background:rgba(255,255,255,.05);border:2px solid rgba(255,255,255,.15);
  border-radius:14px;padding:14px;width:100%;}
.class-title{font-family:'Press Start 2P',monospace;font-size:.52rem;
  color:var(--neon-cyan);margin-bottom:10px;}
.student-list{display:flex;flex-direction:column;gap:6px;max-height:200px;overflow-y:auto;}
.student-row{display:flex;align-items:center;justify-content:space-between;
  background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);
  border-radius:9px;padding:9px 12px;}
.student-name-txt{font-size:.82rem;font-weight:700;}
.student-score-badge{font-family:'Press Start 2P',monospace;font-size:.55rem;
  color:var(--neon-gold);}
.add-student-row{display:flex;gap:8px;margin-top:8px;}
.add-student-in{flex:1;padding:9px;border:1px solid rgba(255,255,255,.2);border-radius:9px;
  background:rgba(255,255,255,.07);color:#fff;font-family:'Nunito',sans-serif;
  font-size:.9rem;font-weight:700;outline:none;}
.add-student-in::placeholder{color:rgba(255,255,255,.3);}
.add-student-btn{background:rgba(0,255,136,.15);border:1px solid rgba(0,255,136,.4);
  color:#00FF88;border-radius:9px;padding:9px 14px;font-size:.8rem;
  font-weight:900;cursor:pointer;white-space:nowrap;}
.escola-mult-grid{display:flex;flex-wrap:wrap;gap:7px;justify-content:center;}
.escola-mult-btn{background:rgba(255,255,255,.06);border:2px solid rgba(255,255,255,.2);
  color:#fff;border-radius:9px;padding:8px 12px;font-family:'Press Start 2P',monospace;
  font-size:.55rem;cursor:pointer;transition:all .15s;}
.escola-mult-btn.sel{background:rgba(255,215,0,.15);border-color:var(--neon-gold);color:var(--neon-gold);}
.escola-mode-btns{display:flex;gap:8px;}
.escola-mode-btn{flex:1;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.2);
  color:rgba(255,255,255,.7);border-radius:9px;padding:10px;font-size:.75rem;
  font-weight:900;cursor:pointer;text-align:center;transition:all .15s;}
.escola-mode-btn.sel{background:rgba(0,255,255,.12);border-color:var(--neon-cyan);color:var(--neon-cyan);}
.escola-hud{display:flex;align-items:center;justify-content:space-between;
  background:rgba(255,255,255,.04);border-radius:11px;padding:10px 14px;}
.escola-hud-student{font-weight:900;font-size:.9rem;}
.escola-hud-meta{font-family:'Press Start 2P',monospace;font-size:.52rem;color:var(--neon-cyan);}
.escola-q-card{background:rgba(255,255,255,.05);border:2px solid rgba(255,255,255,.14);
  border-radius:18px;padding:20px;text-align:center;}
.escola-opts{display:grid;grid-template-columns:1fr 1fr;gap:9px;}
.eo-btn{background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.2);
  border-radius:13px;padding:17px 6px;font-family:'Press Start 2P',monospace;
  font-size:.95rem;color:#fff;cursor:pointer;transition:all .15s;}
.eo-btn:hover:not(:disabled){background:rgba(255,255,255,.15);border-color:var(--neon-cyan);}
.eo-btn.correct{background:rgba(0,255,136,.2);border-color:#00FF88;}
.eo-btn.wrong{background:rgba(255,0,68,.2);border-color:#FF0044;}
.report-student-row{display:flex;align-items:center;gap:10px;
  background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);
  border-radius:11px;padding:12px;margin-bottom:8px;}
.rsr-avatar{font-size:1.6rem;flex-shrink:0;}
.rsr-info{flex:1;min-width:0;}
.rsr-name{font-size:.85rem;font-weight:900;}
.rsr-stats{font-size:.7rem;color:rgba(255,255,255,.55);margin-top:2px;}
.rsr-score{font-family:'Press Start 2P',monospace;font-size:.75rem;
  text-align:right;flex-shrink:0;}
.rsr-bar-wrap{background:rgba(255,255,255,.08);border-radius:4px;height:5px;overflow:hidden;margin-top:4px;}
.rsr-bar{height:100%;border-radius:4px;}
.escola-timer-wrap{background:rgba(255,255,255,.08);border-radius:8px;height:10px;overflow:hidden;}
.escola-timer-fill{height:100%;border-radius:8px;
  background:linear-gradient(90deg,var(--neon-purple),var(--neon-blue));
  transition:width .1s linear;}
`;

(function injectEscolaCSS() {
  const style = document.createElement('style');
  style.textContent = ESCOLA_CSS;
  document.head.appendChild(style);
})();

// ---- Estado da Escola ----
const ES = {
  students: [],
  selectedMults: [2],
  mode: 'sequential',   // 'sequential' | 'random' | 'blitz'
  questionsPerStudent: 5,
  currentStudentIdx: 0,
  currentQ: 0,
  questions: [],
  timerInt: null,
  timerSec: 0,
  blitzTime: 60,
  sessionResults: [],
};

const ESCOLA_AVATARS = ['🧒','👦','👧','🧑','👨','👩','🧑‍🎓','👨‍🎓','👩‍🎓','🧙‍♂️','🧙‍♀️','🦸'];

function injectEscolaScreens() {
  if (document.getElementById('screen-escola-setup')) return;

  const setupHTML = `
  <section class="screen" id="screen-escola-setup">
    <div class="section-title" style="margin-top:10px">🏫 MODO ESCOLA</div>
    <p style="text-align:center;font-size:.8rem;color:rgba(255,255,255,.5);line-height:1.6">
      Treine uma turma inteira — cada aluno tem sua vez!
    </p>

    <div class="escola-class-card">
      <div class="class-title">👤 ALUNOS DA TURMA</div>
      <div class="student-list" id="es-student-list">
        <div style="text-align:center;font-size:.75rem;color:rgba(255,255,255,.3);padding:10px">
          Adicione alunos abaixo
        </div>
      </div>
      <div class="add-student-row">
        <input class="add-student-in" id="es-new-name" placeholder="Nome do aluno..." maxlength="20"
          onkeydown="if(event.key==='Enter')addEscolaStudent()">
        <button class="add-student-btn" onclick="addEscolaStudent()">+ Add</button>
      </div>
    </div>

    <div class="escola-class-card">
      <div class="class-title">✖️ TABUADAS</div>
      <div class="escola-mult-grid" id="es-mult-grid"></div>
    </div>

    <div class="escola-class-card">
      <div class="class-title">⚙️ MODO DE JOGO</div>
      <div class="escola-mode-btns">
        <div class="escola-mode-btn sel" id="esm-sequential" onclick="setEscolaMode('sequential')">
          📋 Sequencial<br><small style="font-size:.65rem;opacity:.7">Em ordem</small>
        </div>
        <div class="escola-mode-btn" id="esm-random" onclick="setEscolaMode('random')">
          🎲 Aleatório<br><small style="font-size:.65rem;opacity:.7">Embaralhado</small>
        </div>
        <div class="escola-mode-btn" id="esm-blitz" onclick="setEscolaMode('blitz')">
          ⚡ Blitz<br><small style="font-size:.65rem;opacity:.7">Contra o relógio</small>
        </div>
      </div>
    </div>

    <div class="escola-class-card">
      <div class="class-title">❓ PERGUNTAS POR ALUNO</div>
      <div style="display:flex;gap:8px;justify-content:center" id="es-qcount-btns"></div>
    </div>

    <div class="mt-auto">
      <button class="btn btn-success" onclick="startEscola()">🏫 Iniciar Aula!</button>
      <button class="btn btn-secondary" onclick="showScreen('screen-start')">← Voltar</button>
    </div>
  </section>`;

  const gameHTML = `
  <section class="screen" id="screen-escola-game">
    <div class="escola-hud">
      <div>
        <div class="escola-hud-student" id="es-g-name">Aluno</div>
        <div style="font-size:.68rem;color:rgba(255,255,255,.45)" id="es-g-student-num">1 de 1</div>
      </div>
      <div style="text-align:right">
        <div class="escola-hud-meta" id="es-g-meta">Q 1/5</div>
        <div style="font-size:.68rem;color:rgba(255,255,255,.45)" id="es-g-score-disp">0 pts</div>
      </div>
    </div>
    <div class="prog-bar-wrap"><div class="prog-bar-fill" id="es-prog-bar" style="width:0%"></div></div>
    <div class="escola-timer-wrap"><div class="escola-timer-fill" id="es-timer-fill" style="width:100%"></div></div>
    <div class="timer-text" id="es-timer-text">⏱️ 10s</div>
    <div class="escola-q-card">
      <div style="font-size:2.4rem" id="es-q-avatar">🧒</div>
      <div class="question-text" id="es-q-text">? × ? = ?</div>
    </div>
    <div class="escola-opts" id="es-opts"></div>
    <div id="es-blitz-info" style="display:none;text-align:center;font-family:'Press Start 2P',monospace;
      font-size:.55rem;color:var(--neon-orange)">⚡ MODO BLITZ — RESPONDA RÁPIDO!</div>
  </section>`;

  const reportHTML = `
  <section class="screen" id="screen-escola-report">
    <div class="section-title" style="margin-top:10px">📊 RELATÓRIO DA AULA</div>
    <div id="es-report-list"></div>
    <div style="width:100%;max-width:300px">
      <button class="btn btn-primary" onclick="resetEscola()">🔄 Nova Aula</button>
      <button class="btn btn-secondary" onclick="showScreen('screen-escola-setup')">⚙️ Reconfigurar</button>
      <button class="btn btn-secondary" onclick="showScreen('screen-start')">🏠 Início</button>
    </div>
  </section>`;

  document.getElementById('app').insertAdjacentHTML('beforeend', setupHTML + gameHTML + reportHTML);
  buildEscolaSetup();
}

function buildEscolaSetup() {
  // Mult grid
  const mg = document.getElementById('es-mult-grid');
  if (mg) {
    mg.innerHTML = [2,3,4,5,6,7,8,9,10].map(m =>
      `<button class="escola-mult-btn ${ES.selectedMults.includes(m) ? 'sel' : ''}"
        id="es-mb-${m}" onclick="toggleEscolaMult(${m})">×${m}</button>`
    ).join('');
  }

  // Questions count
  const qb = document.getElementById('es-qcount-btns');
  if (qb) {
    qb.innerHTML = [3, 5, 10, 15].map(n =>
      `<button onclick="setEscolaQCount(${n})" id="es-qc-${n}" style="
        background:${ES.questionsPerStudent===n?'rgba(255,215,0,.15)':'rgba(255,255,255,.06)'};
        border:2px solid ${ES.questionsPerStudent===n?'var(--neon-gold)':'rgba(255,255,255,.2)'};
        color:#fff;border-radius:9px;padding:8px 14px;font-family:'Press Start 2P',monospace;
        font-size:.55rem;cursor:pointer">${n}</button>`
    ).join('');
  }
}

function openEscola() {
  injectEscolaScreens();
  showScreen('screen-escola-setup');
}

function addEscolaStudent() {
  const input = document.getElementById('es-new-name');
  const name = input.value.trim();
  if (!name) return;
  ES.students.push({
    name,
    avatar: ESCOLA_AVATARS[ES.students.length % ESCOLA_AVATARS.length],
    score: 0, correct: 0, total: 0,
  });
  input.value = '';
  renderStudentList();
}

function renderStudentList() {
  const list = document.getElementById('es-student-list');
  if (!list) return;
  if (ES.students.length === 0) {
    list.innerHTML = `<div style="text-align:center;font-size:.75rem;color:rgba(255,255,255,.3);padding:10px">Adicione alunos abaixo</div>`;
    return;
  }
  list.innerHTML = ES.students.map((s, i) => `
    <div class="student-row">
      <span style="font-size:1.2rem">${s.avatar}</span>
      <span class="student-name-txt">${s.name}</span>
      <button onclick="removeEscolaStudent(${i})" style="background:rgba(255,0,68,.15);
        border:1px solid rgba(255,0,68,.3);color:#FF0044;border-radius:6px;
        padding:4px 8px;font-size:.7rem;cursor:pointer">✕</button>
    </div>`).join('');
}

function removeEscolaStudent(i) {
  ES.students.splice(i, 1);
  renderStudentList();
}

function toggleEscolaMult(m) {
  const idx = ES.selectedMults.indexOf(m);
  if (idx >= 0) {
    if (ES.selectedMults.length === 1) return; // ao menos 1
    ES.selectedMults.splice(idx, 1);
  } else {
    ES.selectedMults.push(m);
  }
  const btn = document.getElementById(`es-mb-${m}`);
  if (btn) btn.classList.toggle('sel', ES.selectedMults.includes(m));
}

function setEscolaMode(mode) {
  ES.mode = mode;
  ['sequential', 'random', 'blitz'].forEach(m => {
    const btn = document.getElementById(`esm-${m}`);
    if (btn) btn.classList.toggle('sel', m === mode);
  });
}

function setEscolaQCount(n) {
  ES.questionsPerStudent = n;
  document.querySelectorAll('[id^="es-qc-"]').forEach(btn => {
    const bv = parseInt(btn.id.replace('es-qc-', ''));
    btn.style.background = bv === n ? 'rgba(255,215,0,.15)' : 'rgba(255,255,255,.06)';
    btn.style.borderColor = bv === n ? 'var(--neon-gold)' : 'rgba(255,255,255,.2)';
  });
}

function genEscolaQuestions() {
  const all = [];
  ES.selectedMults.forEach(mult => {
    for (let f = 1; f <= 10; f++) {
      const ans = mult * f;
      const wrongs = new Set();
      while (wrongs.size < 3) {
        const w = ans + (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 5) + 1);
        if (w > 0 && w !== ans) wrongs.add(w);
      }
      all.push({ mult, f, ans, opts: [ans, ...wrongs].sort(() => Math.random() - 0.5) });
    }
  });
  return all.sort(() => Math.random() - 0.5);
}

function startEscola() {
  if (ES.students.length === 0) {
    const input = document.getElementById('es-new-name');
    if (input) { input.style.border = '2px solid var(--neon-red)'; input.placeholder = 'Adicione ao menos 1 aluno!'; }
    return;
  }

  // Reset scores
  ES.students.forEach(s => { s.score = 0; s.correct = 0; s.total = 0; });
  ES.sessionResults = [];
  ES.currentStudentIdx = 0;
  ES.currentQ = 0;

  if (ES.mode === 'random') {
    ES.students = ES.students.slice().sort(() => Math.random() - 0.5);
  }

  showScreen('screen-escola-game');
  startNextEscolaStudent();
}

function startNextEscolaStudent() {
  if (ES.currentStudentIdx >= ES.students.length) {
    finishEscola();
    return;
  }
  const student = ES.students[ES.currentStudentIdx];
  ES.questions = genEscolaQuestions().slice(0, ES.questionsPerStudent);
  ES.currentQ = 0;
  student.score = 0; student.correct = 0; student.total = 0;

  document.getElementById('es-g-name').textContent = `${student.avatar} ${student.name}`;
  document.getElementById('es-g-student-num').textContent =
    `Aluno ${ES.currentStudentIdx + 1} de ${ES.students.length}`;

  const blitzInfo = document.getElementById('es-blitz-info');
  blitzInfo.style.display = ES.mode === 'blitz' ? 'block' : 'none';

  if (ES.mode === 'blitz') {
    // Blitz: responde o máximo em 60s
    ES.questions = genEscolaQuestions(); // muitas perguntas
    startBlitzTimer(student);
  } else {
    drawEscolaQ();
  }
}

function drawEscolaQ() {
  if (ES.currentQ >= ES.questions.length) {
    endStudentTurn();
    return;
  }
  const q = ES.questions[ES.currentQ];
  const student = ES.students[ES.currentStudentIdx];

  document.getElementById('es-q-avatar').textContent = student.avatar;
  document.getElementById('es-q-text').textContent = `${q.mult} × ${q.f} = ?`;
  document.getElementById('es-g-meta').textContent = `Q ${ES.currentQ + 1}/${ES.questionsPerStudent}`;
  document.getElementById('es-g-score-disp').textContent = `${student.score} pts`;
  document.getElementById('es-prog-bar').style.width =
    `${(ES.currentQ / ES.questionsPerStudent) * 100}%`;

  document.getElementById('es-opts').innerHTML = q.opts.map(o =>
    `<button class="eo-btn" onclick="escolaAnswer(${o})">${o}</button>`
  ).join('');

  startEscolaTimer(10);
}

function startEscolaTimer(secs) {
  clearInterval(ES.timerInt);
  ES.timerSec = secs;
  tickEscolaTimer(secs);
  ES.timerInt = setInterval(() => {
    ES.timerSec -= 0.1;
    tickEscolaTimer(secs);
    if (ES.timerSec <= 0) {
      clearInterval(ES.timerInt);
      if (ES.mode !== 'blitz') escolaAnswer(null);
    }
  }, 100);
}

function tickEscolaTimer(total) {
  const pct = Math.max(0, (ES.timerSec / total) * 100);
  document.getElementById('es-timer-fill').style.width = pct + '%';
  document.getElementById('es-timer-text').textContent = `⏱️ ${Math.ceil(ES.timerSec)}s`;
}

function startBlitzTimer(student) {
  clearInterval(ES.timerInt);
  ES.timerSec = ES.blitzTime;
  document.getElementById('es-g-meta').textContent = 'BLITZ!';
  ES.currentQ = 0;
  drawEscolaQBlitz();

  ES.timerInt = setInterval(() => {
    ES.timerSec -= 0.1;
    tickEscolaTimer(ES.blitzTime);
    if (ES.timerSec <= 0) {
      clearInterval(ES.timerInt);
      endStudentTurn();
    }
  }, 100);
}

function drawEscolaQBlitz() {
  if (ES.currentQ >= ES.questions.length) {
    ES.questions = genEscolaQuestions();
    ES.currentQ = 0;
  }
  const q = ES.questions[ES.currentQ];
  const student = ES.students[ES.currentStudentIdx];

  document.getElementById('es-q-avatar').textContent = student.avatar;
  document.getElementById('es-q-text').textContent = `${q.mult} × ${q.f} = ?`;
  document.getElementById('es-g-score-disp').textContent = `${student.score} pts`;

  document.getElementById('es-opts').innerHTML = q.opts.map(o =>
    `<button class="eo-btn" onclick="escolaAnswerBlitz(${o})">${o}</button>`
  ).join('');
}

window.escolaAnswerBlitz = function(val) {
  const q = ES.questions[ES.currentQ];
  const student = ES.students[ES.currentStudentIdx];
  const ok = val === q.ans;

  document.querySelectorAll('.eo-btn').forEach(b => {
    b.disabled = true;
    const v = parseInt(b.textContent);
    if (v === q.ans) b.classList.add('correct');
    else if (v === val && !ok) b.classList.add('wrong');
  });

  student.total++;
  if (ok) { student.score++; student.correct++; }

  ES.currentQ++;
  setTimeout(drawEscolaQBlitz, 400);
};

window.escolaAnswer = function(val) {
  clearInterval(ES.timerInt);
  const q = ES.questions[ES.currentQ];
  const student = ES.students[ES.currentStudentIdx];
  const ok = val === q.ans;

  document.querySelectorAll('.eo-btn').forEach(b => {
    b.disabled = true;
    const v = parseInt(b.textContent);
    if (v === q.ans) b.classList.add('correct');
    else if (v === val && !ok) b.classList.add('wrong');
  });

  student.total++;
  if (ok) { student.score++; student.correct++; }
  ES.currentQ++;

  setTimeout(() => drawEscolaQ(), 600);
};

function endStudentTurn() {
  clearInterval(ES.timerInt);
  const student = ES.students[ES.currentStudentIdx];
  ES.sessionResults.push({ ...student });
  ES.currentStudentIdx++;

  if (ES.currentStudentIdx < ES.students.length) {
    // Transição entre alunos
    showStudentTransition(() => startNextEscolaStudent());
  } else {
    finishEscola();
  }
}

function showStudentTransition(cb) {
  const overlay = document.createElement('div');
  overlay.style.cssText = `position:fixed;top:0;left:0;width:100%;height:100%;
    background:rgba(0,0,0,.82);display:flex;flex-direction:column;align-items:center;
    justify-content:center;z-index:1000;gap:14px;`;
  const student = ES.students[ES.currentStudentIdx];
  const prev = ES.students[ES.currentStudentIdx - 1];
  overlay.innerHTML = `
    <div style="font-size:3rem">${prev.avatar}</div>
    <div style="font-family:'Press Start 2P',monospace;font-size:.65rem;color:var(--neon-green);line-height:1.9;text-align:center">
      ${prev.name.toUpperCase()}<br>TERMINOU!<br>${prev.score} pts
    </div>
    <div style="font-size:.8rem;color:rgba(255,255,255,.5);text-align:center">
      Passe para ${student.avatar} ${student.name}
    </div>
    <button onclick="this.closest('div[style]').remove();${cb.name ? cb.name + '()' : ''}"
      style="background:linear-gradient(135deg,#7B2FBE,#4A90E2);color:#fff;border:none;
        border-radius:14px;padding:14px 28px;font-family:'Nunito',sans-serif;
        font-size:1rem;font-weight:900;cursor:pointer">▶ Próximo Aluno</button>`;
  document.body.appendChild(overlay);

  // fallback direto via onclick string
  overlay.querySelector('button').onclick = () => { overlay.remove(); cb(); };
}

function finishEscola() {
  clearInterval(ES.timerInt);
  const sorted = [...ES.sessionResults].sort((a, b) => b.score - a.score);
  const medals = ['🥇', '🥈', '🥉'];

  document.getElementById('es-report-list').innerHTML = sorted.map((s, i) => {
    const acc = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
    const barColor = acc >= 80 ? '#00FF88' : acc >= 50 ? '#FFD700' : '#FF0044';
    return `<div class="report-student-row">
      <div class="rsr-avatar">${i < 3 ? medals[i] : s.avatar}</div>
      <div class="rsr-info">
        <div class="rsr-name">${s.name}</div>
        <div class="rsr-stats">${s.correct}/${s.total} acertos · ${acc}%</div>
        <div class="rsr-bar-wrap">
          <div class="rsr-bar" style="width:${acc}%;background:${barColor}"></div>
        </div>
      </div>
      <div class="rsr-score" style="color:${barColor}">${s.score} pts</div>
    </div>`;
  }).join('');

  showScreen('screen-escola-report');
  if (typeof confetti === 'function' && sorted[0]) confetti(40);
}

function resetEscola() {
  ES.students.forEach(s => { s.score = 0; s.correct = 0; s.total = 0; });
  ES.sessionResults = [];
  ES.currentStudentIdx = 0;
  ES.currentQ = 0;
  renderStudentList();
  showScreen('screen-escola-setup');
}
