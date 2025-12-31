// -------------------------
// XP SYSTEM
// -------------------------
function addXP(amount) {
    let xp = parseInt(localStorage.getItem("xp")) || 0;
    xp += amount;
    localStorage.setItem("xp", xp);
    console.log("XP Added:", amount);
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

// 1️⃣ WHOLE NUMBERS
const wholeQuestions = [
    { q: "12 + 18 =", a: "30" },
    { q: "45 - 19 =", a: "26" },
    { q: "8 × 7 =", a: "56" },
    { q: "90 ÷ 9 =", a: "10" },
    { q: "23 + 47 =", a: "70" },
    { q: "66 - 22 =", a: "44" },
    { q: "9 × 9 =", a: "81" },
    { q: "100 - 48 =", a: "52" },
    { q: "14 × 3 =", a: "42" },
    { q: "55 + 33 =", a: "88" }
];

// 2️⃣ FRACTIONS
const fractionQuestions = [
    { q: "1/2 + 1/3 =", a: "5/6" },
    { q: "3/4 - 1/4 =", a: "1/2" },
    { q: "1/3 + 1/6 =", a: "1/2" },
    { q: "5/6 - 1/2 =", a: "1/3" },
    { q: "2/5 + 1/5 =", a: "3/5" },
    { q: "7/8 - 1/8 =", a: "6/8" },
    { q: "1/4 + 2/4 =", a: "3/4" },
    { q: "3/5 - 1/10 =", a: "1/2" },
    { q: "2/3 + 1/3 =", a: "1" },
    { q: "4/6 simplified =", a: "2/3" }
];

// 3️⃣ DECIMALS
const decimalQuestions = [
    { q: "0.5 + 0.3 =", a: "0.8" },
    { q: "1.2 - 0.7 =", a: "0.5" },
    { q: "2.5 + 1.1 =", a: "3.6" },
    { q: "4.8 - 3.3 =", a: "1.5" },
    { q: "0.9 + 0.6 =", a: "1.5" },
    { q: "3.5 - 2.4 =", a: "1.1" },
    { q: "1.1 + 1.1 =", a: "2.2" },
    { q: "5.0 - 2.5 =", a: "2.5" },
    { q: "0.75 + 0.25 =", a: "1" },
    { q: "2.2 + 0.3 =", a: "2.5" }
];

// 4️⃣ GEOMETRY BASICS
const geometryQuestions = [
    { q: "How many sides does a triangle have?", a: "3" },
    { q: "A square has how many equal sides?", a: "4" },
    { q: "Right angle measure =", a: "90" },
    { q: "A shape with 5 sides is a ____ ?", a: "pentagon" },
    { q: "Angles in a straight line add up to?", a: "180" },
    { q: "A shape with 6 sides is a ____ ?", a: "hexagon" },
    { q: "A line with no endpoints is called?", a: "line" },
    { q: "Half a circle is called?", a: "semicircle" },
    { q: "The longest side of a triangle is called?", a: "hypotenuse" },
    { q: "Shape with 3 equal sides?", a: "equilateral triangle" }
];

// -------------------------
// START TOPIC
// -------------------------
function startTopic(topic) {
    if (topic === "whole") currentQuestions = wholeQuestions;
    if (topic === "fractions") currentQuestions = fractionQuestions;
    if (topic === "decimals") currentQuestions = decimalQuestions;
    if (topic === "geometry") currentQuestions = geometryQuestions;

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

    const q = currentQuestions[currentIndex];

    document.getElementById("question-box").innerHTML = `
        <h2>Question ${currentIndex + 1} / ${totalQuestions}</h2>
        <p>${q.q}</p>
        <input id="answer" placeholder="Enter answer">
        <button onclick="checkAnswer()">Submit</button>
    `;
}

// -------------------------
// CHECK ANSWER
// -------------------------
function checkAnswer() {
    const user = document.getElementById("answer").value.trim().toLowerCase();
    const correct = currentQuestions[currentIndex].a.toLowerCase();

    if (user === correct) {
        score++;
        addXP(10);
        alert("Correct! +10 XP");
    } else {
        alert("Wrong! Correct answer: " + currentQuestions[currentIndex].a);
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
        <button onclick="window.location.href='class6.html'">Back</button>
    `;
}
