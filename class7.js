// -------------------------
// XP SYSTEM
// -------------------------
function addXP(amount) {
    let xp = parseInt(localStorage.getItem("xp")) || 0;
    xp += amount;
    localStorage.setItem("xp", xp);
    console.log("XP added:", amount);
}

// -------------------------
// GAME VARIABLES
// -------------------------
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let totalQuestions = 10;

// -------------------------
// QUESTION BANKS (10 EACH)
// -------------------------

// Integers – Class 7
const integersQuestions = [
    { q: "(-15) + (+9) =", a: "-6" },
    { q: "(-12) - (-7) =", a: "-5" },
    { q: "(-9) × (-4) =", a: "36" },
    { q: "(-24) ÷ (−6) =", a: "4" },
    { q: "(+18) + (−27) =", a: "-9" },
    { q: "(-35) - (+12) =", a: "-47" },
    { q: "(+20) ÷ (-5) =", a: "-4" },
    { q: "(-50) + (+13) =", a: "-37" },
    { q: "(-9) × (+7) =", a: "-63" },
    { q: "(+42) - (−28) =", a: "70" }
];

// Algebra – Class 7
const algebraQuestions = [
    { q: "Simplify: 5x − 2x + 9", a: "3x + 9" },
    { q: "Simplify: 3a + 7a − 4", a: "10a − 4" },
    { q: "Value of 4x − 5 when x = 3", a: "7" },
    { q: "Simplify: 12y − 4y + 18", a: "8y + 18" },
    { q: "Value of 7a + 6 when a = 4", a: "34" },
    { q: "Simplify: x + x + x + 5", a: "3x + 5" },
    { q: "Simplify: 9m − 2m − 3", a: "7m − 3" },
    { q: "Value of 6p − 2 when p = 5", a: "28" },
    { q: "Simplify: 8k + 3k + 2", a: "11k + 2" },
    { q: "Value of 10y + 4 when y = 6", a: "64" }
];

// Rational Numbers – Class 7
const rationalQuestions = [
    { q: "1/2 + 3/4 =", a: "5/4" },
    { q: "5/6 − 1/3 =", a: "1/2" },
    { q: "(2/3) × (3/5) =", a: "2/5" },
    { q: "(4/7) ÷ (2/3) =", a: "6/7" },
    { q: "1/4 + 2/5 =", a: "13/20" },
    { q: "7/8 − 3/16 =", a: "11/16" },
    { q: "(5/9) × (6/7) =", a: "10/21" },
    { q: "(3/4) ÷ (9/16) =", a: "4/3" },
    { q: "2/5 + 1/10 =", a: "1/2" },
    { q: "5/12 − 1/8 =", a: "7/24" }
];

// -------------------------
// START TOPIC
// -------------------------
function startTopic(topic) {

    if (topic === "integers") currentQuestions = integersQuestions;
    if (topic === "algebra") currentQuestions = algebraQuestions;
    if (topic === "rational") currentQuestions = rationalQuestions;

    score = 0;
    currentIndex = 0;

    document.getElementById("home-screen").style.display = "none";
    document.getElementById("game-screen").style.display = "block";

    loadQuestion();
}

// -------------------------
// LOAD QUESTION
// -------------------------
function loadQuestion() {
    if (currentIndex >= totalQuestions) {
        endGame();
        return;
    }

    let qData = currentQuestions[currentIndex];
    document.getElementById("question-box").innerHTML = `
        <h2>Question ${currentIndex + 1} / ${totalQuestions}</h2>
        <p>${qData.q}</p>
        <input id="answer" placeholder="Enter answer">
        <button onclick="checkAnswer()">Submit</button>
    `;
}

// -------------------------
// CHECK ANSWER
// -------------------------
function checkAnswer() {
    let user = document.getElementById("answer").value.trim();
    let correct = currentQuestions[currentIndex].a;

    if (user === correct) {
        score++;
        addXP(10);
        alert("Correct! +10 XP");
    } else {
        alert("Wrong! Correct answer: " + correct);
    }

    currentIndex++;
    loadQuestion();
}

// -------------------------
// END GAME
// -------------------------
function endGame() {
    document.getElementById("game-screen").innerHTML = `
        <h2>Game Completed!</h2>
        <p>Your Score: <strong>${score} / ${totalQuestions}</strong></p>
        <button onclick="location.reload()">Play Again</button>
        <button onclick="window.location.href='class7.html'">Back</button>
    `;
}
