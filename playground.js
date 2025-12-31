// playground.js
// Completed game engine for Math Playground (works with the HTML you provided)
// - Shows games in the fullscreen #game-screen element
// - Timer, XP, level system
// - Exit button restores the main UI
// - Games: math-bingo, prime-hunt, algebra-arcade, geometry-dash, probability-poker

/* ==========================
   GLOBAL STATE & HELPERS
   ========================== */

let xp = parseInt(localStorage.getItem("xp")) || 0;
let level = Math.floor(xp / 100) + 1;
const xpEl = () => document.getElementById("xp");
const levelEl = () => document.getElementById("level");

function updateHUD() {
  if (xpEl()) xpEl().innerText = xp;
  if (levelEl()) levelEl().innerText = level;
}
updateHUD();

function awardXP(amount) {
  // Add XP, persist, refresh level display
  amount = Math.max(0, Math.floor(amount || 0));
  xp = (xp || 0) + amount;
  localStorage.setItem("xp", xp);
  level = Math.floor(xp / 100) + 1;
  updateHUD();
}

/* ==========================
   UI / Screen management
   ========================== */

const gameScreen = () => document.getElementById("game-screen");
const gameArea = () => document.getElementById("game-area");
const gameTitle = () => document.getElementById("game-title");
let globalTimerId = null;
let remainingSeconds = 0;
let activeGameId = null;
let gameSession = null; // object to hold game-specific state

function showGameScreen() {
  const gs = gameScreen();
  if (!gs) return;
  gs.style.display = "block";
  document.body.style.overflow = "hidden";
}
function hideGameScreen() {
  const gs = gameScreen();
  if (!gs) return;
  gs.style.display = "none";
  document.body.style.overflow = "";
  clearGlobalTimer();
  clearGameArea();
  activeGameId = null;
  gameSession = null;
}
function clearGameArea() {
  const ga = gameArea();
  if (ga) ga.innerHTML = "";
}
function setTitle(text) {
  const t = gameTitle();
  if (t) t.innerText = text || "";
}

/* ==========================
   TIMER
   ========================== */

function startGlobalTimer(seconds, onExpire) {
  clearGlobalTimer();
  remainingSeconds = Math.max(0, Math.floor(seconds));
  renderTimer();
  globalTimerId = setInterval(() => {
    remainingSeconds--;
    renderTimer();
    if (remainingSeconds <= 0) {
      clearGlobalTimer();
      if (typeof onExpire === "function") onExpire();
    }
  }, 1000);
}
function clearGlobalTimer() {
  if (globalTimerId !== null) {
    clearInterval(globalTimerId);
    globalTimerId = null;
  }
  remainingSeconds = 0;
  renderTimer();
}
function renderTimer() {
  const ga = gameArea();
  if (!ga) return;
  let timerEl = document.getElementById("__game_timer");
  if (!timerEl) {
    timerEl = document.createElement("div");
    timerEl.id = "__game_timer";
    timerEl.style.fontWeight = "700";
    timerEl.style.marginBottom = "12px";
    ga.prepend(timerEl);
  }
  timerEl.innerText = `Time left: ${remainingSeconds}s`;
}

/* ==========================
   ENTRY POINT - startGame
   ========================== */

/**
 * startGame(gameId)
 * gameId: one of 'math-bingo','prime-hunt','algebra-arcade','geometry-dash','probability-poker'
 * Reads difficulty select by id `difficulty-<gameId>`
 */
function startGame(gameId) {
  // read difficulty
  const diffSelect = document.getElementById(`difficulty-${gameId}`);
  const difficulty = diffSelect ? diffSelect.value : "medium";

  // map difficulty -> settings
  const settings = {
    easy:   { seconds: 300, baseXP: 20, totalQ: 8 },
    medium: { seconds: 240, baseXP: 30, totalQ: 10 },
    hard:   { seconds: 180, baseXP: 50, totalQ: 12 }
  }[difficulty] || { seconds: 240, baseXP: 30, totalQ: 10 };

  activeGameId = gameId;
  showGameScreen();
  setTitle(getGameDisplayName(gameId) + ` — ${difficulty.toUpperCase()}`);
  clearGameArea();

  // prepare session container
  gameSession = {
    id: gameId,
    difficulty,
    settings,
    score: 0,
    total: settings.totalQ
  };

  // start timer (expire => handle lose/timeout)
  startGlobalTimer(settings.seconds, () => {
    onGameTimeout();
  });

  // load game UI
  if (gameId === "math-bingo") loadMathBingo(gameSession);
  else if (gameId === "prime-hunt") loadPrimeHunt(gameSession);
  else if (gameId === "algebra-arcade") loadAlgebraArcade(gameSession);
  else if (gameId === "geometry-dash") loadGeometryDash(gameSession);
  else if (gameId === "probability-poker") loadProbabilityPoker(gameSession);
  else {
    const ga = gameArea();
    if (ga) ga.innerHTML = `<p>Unknown game: ${gameId}</p>`;
  }
}

function exitGame() {
  clearGlobalTimer();
  hideGameScreen();
}

/* ==========================
   UTILS
   ========================== */

function getGameDisplayName(id) {
  return ({
    "math-bingo": "Math Bingo",
    "prime-hunt": "Prime Hunt",
    "algebra-arcade": "Algebra Arcade",
    "geometry-dash": "Geometry Dash",
    "probability-poker": "Probability Poker"
  }[id] || id);
}

function finishSessionWin(session) {
  if (!session) session = gameSession;
  const awarded = Math.max(0, session.settings.baseXP * (session.score || 0));
  awardRoundResult(true, session.score, session.total, awarded);
}

function finishSessionLose(session) {
  if (!session) session = gameSession;
  const awarded = Math.max(0, Math.floor(session.settings.baseXP * (session.score || 0) / 2));
  awardRoundResult(false, session.score, session.total, awarded);
}

function awardRoundResult(won, correctCount, totalCount, xpAmount) {
  clearGlobalTimer();
  const ga = gameArea();
  if (!ga) return;
  ga.innerHTML = `
    <div style="padding:18px">
      <h3>${won ? "Well done!" : "Time's up / Finished"}</h3>
      <p style="font-weight:700">Score: ${correctCount} / ${totalCount}</p>
      <p>XP awarded: <strong>${xpAmount}</strong></p>
      <div style="margin-top:14px">
        <button id="collect-xp-btn" style="padding:10px 14px;border-radius:8px;border:none;background:#2ecc71;color:white;cursor:pointer">Collect XP & Return</button>
        <button id="retry-btn" style="padding:10px 14px;border-radius:8px;margin-left:10px;border:none;background:#f39c12;color:white;cursor:pointer">Play Again</button>
      </div>
    </div>
  `;
  document.getElementById("collect-xp-btn").onclick = () => {
    awardXP(xpAmount);
    alert(`You earned ${xpAmount} XP! Level: ${level}`);
    hideGameScreen();
  };
  document.getElementById("retry-btn").onclick = () => {
    if (!gameSession) return;
    startGame(gameSession.id);
  };
}

/* ==========================
   TIMEOUT HANDLER
   ========================== */
function onGameTimeout() {
  finishSessionLose();
}

/* ==========================
   GAME: MATH BINGO
   ========================== */

function makeMultiplicationQuestion() {
  const a = Math.floor(Math.random() * 12) + 1;
  const b = Math.floor(Math.random() * 12) + 1;
  return {
    text: `${a} × ${b} = ?`,
    answer: a * b,
    choices: shuffleUnique([a * b, a * b + randInt(2,8), Math.max(1, a * b - randInt(1,6)), a * b + randInt(9,16)], String)
  };
}

// helper to ensure uniqueness by map function
function shuffleUnique(arr, keyFn) {
  const seen = new Set();
  const out = [];
  for (const v of arr) {
    const k = keyFn ? keyFn(v) : v;
    if (!seen.has(k)) {
      seen.add(k);
      out.push(v);
    }
  }
  return shuffle(out);
}

function loadMathBingo(session) {
  const ga = gameArea();
  session.qIndex = 0;
  session.score = 0;
  session.questions = Array.from({ length: session.total }, () => makeMultiplicationQuestion());
  renderMathBingoQuestion(session);
}

function renderMathBingoQuestion(session) {
  const ga = gameArea();
  const q = session.questions[session.qIndex];
  if (!ga || !q) return;
  ga.innerHTML = `
    <div>
      <h3>Question ${session.qIndex + 1} / ${session.total}</h3>
      <p style="font-size:20px; font-weight:700">${q.text}</p>
      <div id="mb-choices" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:12px"></div>
      <div style="margin-top:18px">
        <small>Correct: ${session.score} • Press Exit to leave</small>
      </div>
    </div>
  `;
  const choicesDiv = document.getElementById("mb-choices");
  q.choices.forEach(c => {
    const btn = document.createElement("button");
    btn.innerText = c;
    styleChoiceButton(btn);
    btn.onclick = () => {
      if (parseInt(c) === q.answer) {
        session.score++;
        btn.style.background = "#2ecc71";
      } else {
        btn.style.background = "#e74c3c";
        for (const ch of choicesDiv.children) {
          if (ch.innerText == q.answer) ch.style.background = "#2ecc71";
        }
      }
      Array.from(choicesDiv.children).forEach(x => x.disabled = true);
      setTimeout(() => {
        session.qIndex++;
        if (session.qIndex >= session.total) {
          finishSessionWin(session);
        } else {
          renderMathBingoQuestion(session);
        }
      }, 700);
    };
    choicesDiv.appendChild(btn);
  });
}

/* ==========================
   GAME: PRIME HUNT
   ========================== */

function loadPrimeHunt(session) {
  session.score = 0;
  session.total = session.settings.totalQ;
  const pool = [];
  while (pool.length < session.total * 2) {
    const n = randInt(2, 120);
    if (!pool.includes(n)) pool.push(n);
  }
  const primes = pool.filter(isPrime);
  if (primes.length < session.total) {
    let x = 2;
    while (primes.length < session.total) {
      if (!pool.includes(x)) { pool.push(x); if (isPrime(x)) primes.push(x); }
      x++;
    }
  }
  session.pool = shuffle(pool).slice(0, Math.max(20, session.total * 2));
  renderPrimeHunt(session);
}

function renderPrimeHunt(session) {
  const ga = gameArea();
  if (!ga) return;
  ga.innerHTML = `<h3>Select ${session.total} prime numbers</h3>
    <div id="prime-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(70px,1fr));gap:8px;margin-top:12px"></div>
    <div style="margin-top:12px"><small>Found: <span id="prime-found">${session.score}</span> / ${session.total}</small></div>
  `;
  const grid = document.getElementById("prime-grid");
  session.pool.forEach(n => {
    const btn = document.createElement("button");
    btn.innerText = n;
    styleChoiceButton(btn);
    btn.onclick = () => {
      btn.disabled = true;
      if (isPrime(n)) {
        btn.style.background = "#2ecc71";
        session.score++;
        document.getElementById("prime-found").innerText = session.score;
        if (session.score >= session.total) {
          finishSessionWin(session);
        }
      } else {
        btn.style.background = "#e74c3c";
      }
    };
    grid.appendChild(btn);
  });
}

/* ==========================
   GAME: ALGEBRA ARCADE
   ========================== */

function makeLinearQuestion() {
  const a = randInt(1, 9);
  const x = randInt(-9, 12);
  const b = randInt(-6, 12);
  const c = a * x + b;
  return {
    text: `${a}x + ${b >= 0 ? "+" + b : b} = ${c}`,
    answer: x
  };
}

function loadAlgebraArcade(session) {
  session.qIndex = 0;
  session.score = 0;
  session.questions = Array.from({ length: session.total }, () => makeLinearQuestion());
  renderAlgebraQuestion(session);
}

function renderAlgebraQuestion(session) {
  const ga = gameArea();
  const q = session.questions[session.qIndex];
  if (!ga || !q) return;
  ga.innerHTML = `
    <div>
      <h3>Question ${session.qIndex + 1} / ${session.total}</h3>
      <p style="font-size:20px; font-weight:700">${q.text}</p>
      <div style="margin-top:10px">
        <input id="alg-input" type="number" style="padding:10px;border-radius:8px;border:1px solid #ccc;width:140px">
        <button id="alg-submit" style="padding:10px 14px;border:none;border-radius:8px;background:#3498db;color:white;margin-left:8px">Submit</button>
      </div>
      <div style="margin-top:12px"><small>Correct: ${session.score}</small></div>
    </div>
  `;
  const submitBtn = document.getElementById("alg-submit");
  submitBtn.onclick = () => {
    const val = parseInt(document.getElementById("alg-input").value);
    if (val === q.answer) {
      session.score++;
      submitBtn.innerText = "✓";
      submitBtn.style.background = "#2ecc71";
    } else {
      submitBtn.innerText = "✕";
      submitBtn.style.background = "#e74c3c";
    }
    setTimeout(() => {
      session.qIndex++;
      if (session.qIndex >= session.total) finishSessionWin(session);
      else renderAlgebraQuestion(session);
    }, 700);
  };
}

/* ==========================
   GAME: GEOMETRY DASH
   ========================== */

function makeGeometryQuestion() {
  const type = randInt(1, 4);
  if (type === 1) {
    const s = randInt(3, 16);
    return { text: `Area of square with side ${s} cm`, answer: s * s };
  } else if (type === 2) {
    const w = randInt(3, 18), h = randInt(2, 16);
    return { text: `Area of rectangle ${w} cm × ${h} cm`, answer: w * h };
  } else if (type === 3) {
    const b = randInt(6, 20), h = randInt(3, 16);
    return { text: `Area of triangle base ${b} cm and height ${h} cm`, answer: (b * h) / 2 };
  } else {
    const r = randInt(2, 12);
    return { text: `Area of circle radius ${r} cm (use π ≈ 3.14)`, answer: parseFloat((3.14 * r * r).toFixed(2)) };
  }
}

function loadGeometryDash(session) {
  session.qIndex = 0;
  session.score = 0;
  session.questions = Array.from({ length: session.total }, () => makeGeometryQuestion());
  renderGeometryQuestion(session);
}

function renderGeometryQuestion(session) {
  const ga = gameArea();
  const q = session.questions[session.qIndex];
  if (!ga || !q) return;
  ga.innerHTML = `
    <div>
      <h3>Question ${session.qIndex + 1} / ${session.total}</h3>
      <p style="font-size:18px; font-weight:700">${q.text}</p>
      <div style="margin-top:12px">
        <input id="geo-input" style="padding:10px;border-radius:8px;border:1px solid #ccc;width:140px" placeholder="Answer">
        <button id="geo-submit" style="padding:10px 14px;border:none;border-radius:8px;background:#3498db;color:white;margin-left:8px">Submit</button>
      </div>
      <div style="margin-top:12px"><small>Correct: ${session.score}</small></div>
    </div>
  `;
  document.getElementById("geo-submit").onclick = () => {
    let valRaw = document.getElementById("geo-input").value;
    if (valRaw === "") return;
    let val = parseFloat(valRaw);
    const correct = parseFloat(Number(q.answer).toFixed(2));
    const ok = Math.abs(val - correct) < 0.51;
    if (ok) {
      session.score++;
      document.getElementById("geo-submit").innerText = "✓";
      document.getElementById("geo-submit").style.background = "#2ecc71";
    } else {
      document.getElementById("geo-submit").innerText = "✕";
      document.getElementById("geo-submit").style.background = "#e74c3c";
    }
    setTimeout(() => {
      session.qIndex++;
      if (session.qIndex >= session.total) finishSessionWin(session);
      else renderGeometryQuestion(session);
    }, 700);
  };
}

/* ==========================
   GAME: PROBABILITY POKER
   ========================== */

function makeProbQuestion() {
  const type = randInt(1, 4);
  if (type === 1) {
    return { text: "If you flip a fair coin, probability of getting HEADS is:", answer: "1/2", choices: ["1/2", "1/3", "1/4", "2/3"] };
  } else if (type === 2) {
    return { text: "Roll a fair die. Probability of a number divisible by 3:", answer: "1/3", choices: ["1/6", "1/3", "1/2", "2/3"] };
  } else if (type === 3) {
    return { text: "A bag has 3 red and 2 blue balls. P(pick red) =", answer: "3/5", choices: ["2/5", "3/5", "1/5", "4/5"] };
  } else {
    return { text: "A card drawn from a fair 52-card deck. P(heart) =", answer: "1/4", choices: ["1/2", "1/4", "1/13", "1/52"] };
  }
}

function loadProbabilityPoker(session) {
  session.qIndex = 0;
  session.score = 0;
  session.questions = Array.from({ length: session.total }, () => makeProbQuestion());
  renderProbQuestion(session);
}

function renderProbQuestion(session) {
  const ga = gameArea();
  const q = session.questions[session.qIndex];
  if (!ga || !q) return;
  ga.innerHTML = `
    <div>
      <h3>Question ${session.qIndex + 1} / ${session.total}</h3>
      <p style="font-size:18px; font-weight:700">${q.text}</p>
      <div id="pp-choices" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"></div>
      <div style="margin-top:12px"><small>Correct: ${session.score}</small></div>
    </div>
  `;
  const cd = document.getElementById("pp-choices");
  q.choices.forEach(ch => {
    const btn = document.createElement("button");
    btn.innerText = ch;
    styleChoiceButton(btn);
    btn.onclick = () => {
      if (ch === q.answer) {
        session.score++;
        btn.style.background = "#2ecc71";
      } else {
        btn.style.background = "#e74c3c";
        for (const child of cd.children) {
          if (child.innerText === q.answer) child.style.background = "#2ecc71";
        }
      }
      Array.from(cd.children).forEach(x => x.disabled = true);
      setTimeout(() => {
        session.qIndex++;
        if (session.qIndex >= session.total) finishSessionWin(session);
        else renderProbQuestion(session);
      }, 700);
    };
    cd.appendChild(btn);
  });
}

/* ==========================
   SMALL HELPERS
   ========================== */

function styleChoiceButton(btn) {
  btn.style.padding = "10px 12px";
  btn.style.border = "none";
  btn.style.borderRadius = "8px";
  btn.style.background = "#ffffff";
  btn.style.cursor = "pointer";
  btn.style.boxShadow = "0 2px 6px rgba(0,0,0,0.06)";
  btn.style.fontWeight = "700";
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}

/* ==========================
   EXPORTS
   ========================== */
window.startGame = startGame;
window.exitGame = exitGame;

/* ==========================
   INIT CHECK
   ========================== */
if (!gameScreen()) {
  console.warn("playground.js: #game-screen not found in DOM. Games will not show.");
}
