let xp = parseInt(localStorage.getItem("xp")) || 0;
let questions = [];
let index = 0;
let correct = 0;

document.getElementById("xp").innerText = xp;

// ------------------------ QUESTION BANK ------------------------------

const questionBank = {
    
    // ---- POLYNOMIALS ----
    polynomials: [
        { q: "Degree of polynomial: 5x³ - 4x + 7 ?", a: "3", o: ["2", "3", "4", "1"] },
        { q: "Value of: (x - 2) at x = 7 ?", a: "5", o: ["5", "4", "3", "9"] },
        { q: "Zero of: x - 9 ?", a: "9", o: ["7", "9", "8", "6"] },
        { q: "Simplify: (3x² + 4x) – (x² – 2x)", a: "2x² + 6x", o: ["2x² + 6x", "4x² + 2x", "x² + 2x", "3x² + 2x"] },
        { q: "Coefficient of x² in: 7x² – 5x + 3 ?", a: "7", o: ["5", "7", "3", "1"] },
        { q: "Value: x² – 4x + 4 at x = 2", a: "0", o: ["4", "2", "0", "1"] },
        { q: "Factor: x² – 16", a: "(x-4)(x+4)", o: ["(x-4)(x+4)", "(x+8)(x-2)", "(x-8)(x+2)", "(x+4)²"] },
        { q: "What type: 3x⁵ ?", a: "Monomial", o: ["Monomial", "Binomial", "Trinomial", "Polynomial"] },
        { q: "Simplify: (2x – 3) + (5x + 7)", a: "7x + 4", o: ["7x + 4", "3x + 4", "7x + 10", "x + 4"] },
        { q: "Zero of: 2x + 8 ?", a: "-4", o: ["-2", "-4", "4", "8"] }
    ],

    // ---- COORDINATE GEOMETRY ----
    coordinate: [
        { q: "Distance between (3,4) & (7,1)?", a: "5", o: ["5", "4", "6", "3"] },
        { q: "Midpoint of (2,6) & (4,10)?", a: "(3,8)", o: ["(3,8)", "(4,6)", "(2,8)", "(3,7)"] },
        { q: "x-coordinate in ordered pair (5, -9)?", a: "5", o: ["-9", "5", "4", "1"] },
        { q: "Slope of line joining (1,2) & (3,8)?", a: "3", o: ["2", "3", "4", "6"] },
        { q: "Distance from origin to (6,8)?", a: "10", o: ["8", "10", "12", "6"] },
        { q: "Midpoint of (0,0) & (10,14)?", a: "(5,7)", o: ["(5,7)", "(7,5)", "(10,7)", "(4,7)"] },
        { q: "Quadrant of point (-3,5)?", a: "II", o: ["I", "II", "III", "IV"] },
        { q: "Distance between (–4,3) & (4,3)?", a: "8", o: ["6", "7", "8", "10"] },
        { q: "Coordinates of origin?", a: "(0,0)", o: ["(0,1)", "(1,0)", "(0,0)", "(1,1)"] },
        { q: "Which axis does (0,8) lie on?", a: "Y-axis", o: ["X-axis", "Y-axis", "None", "Both"] }
    ],

    // ---- MENSURATION ----
    mensuration: [
        { q: "Surface area of cube side 10cm?", a: "600 cm²", o: ["500", "600 cm²", "700", "750"] },
        { q: "Volume of cylinder: r=7,h=10", a: "1540 cm³", o: ["1400", "1540 cm³", "1700", "1840"] },
        { q: "Area of triangle with sides 13,14,15?", a: "84 cm²", o: ["78", "84 cm²", "90", "96"] },
        { q: "Area of circle radius 21cm?", a: "1386 cm²", o: ["1320", "1386 cm²", "1450", "1500"] },
        { q: "CSA of cone r=7 slant=25", a: "550 cm²", o: ["530", "550 cm²", "500", "600"] },
        { q: "Volume of sphere r=7", a: "1436 cm³", o: ["1500", "1436 cm³", "1600", "1200"] },
        { q: "Diagonal of cuboid 6×8×10", a: "√200", o: ["√200", "20", "18", "14"] },
        { q: "Perimeter of regular hexagon side 12", a: "72", o: ["70", "72", "75", "60"] },
        { q: "Area of trapezium a=18,b=26,h=14", a: "308 cm²", o: ["300", "308 cm²", "320", "350"] },
        { q: "Volume of cone r=3,h=12", a: "113 cm³", o: ["100", "113 cm³", "130", "115"] }
    ],

    // ---- LINEAR EQUATIONS IN TWO VARIABLES ----
    linear: [
        { q: "Solve system: x + y = 10, x – y = 2", a: "(6,4)", o: ["(6,4)", "(4,6)", "(5,5)", "(8,2)"] },
        { q: "Solve: 2x + 3y = 21 & x + y = 8", a: "(3,5)", o: ["(4,4)", "(3,5)", "(2,6)", "(5,3)"] },
        { q: "Solve: x – 2y = 4 & x + y = 13", a: "(10,3)", o: ["(9,4)", "(10,3)", "(11,2)", "(12,1)"] },
        { q: "Solve: 3x + y = 16 & x – y = 2", a: "(3,1)", o: ["(3,1)", "(4,2)", "(5,1)", "(6,0)"] },
        { q: "Solve: 2x – y = 1 & x + y = 12", a: "(13/3,23/3)", o: ["(4,8)", "(13/3,23/3)", "(5,7)", "(6,6)"] },
        { q: "Solve: x/2 + y/3 = 5 & x – y = 4", a: "(9,5)", o: ["(8,4)", "(9,5)", "(10,6)", "(7,3)"] },
        { q: "Solve: 4x – y = 11 & x + y = 9", a: "(4,5)", o: ["(4,5)", "(5,4)", "(3,6)", "(6,3)"] },
        { q: "Solve: 5x + 3y = 39 & x – y = 3", a: "(6,3)", o: ["(6,3)", "(5,4)", "(7,2)", "(8,1)"] },
        { q: "Solve: x + 2y = 14 & 2x – y = 1", a: "(4,5)", o: ["(5,4)", "(4,5)", "(6,3)", "(3,6)"] },
        { q: "Solve: 3x – 2y = 7 & x + y = 11", a: "(9,2)", o: ["(9,2)", "(8,3)", "(10,1)", "(7,4)"] }
    ],

    // ---- ALGEBRAIC IDENTITIES ----
    identities: [
        { q: "Expand: (a + b)²", a: "a² + 2ab + b²", o: ["a² + ab + b²", "a² + 2ab + b²", "a² - 2ab + b²", "2a² + b²"] },
        { q: "Expand: (a – b)²", a: "a² - 2ab + b²", o: ["a² - 2ab + b²", "a² + 2ab + b²", "a² - ab + b²", "a² + b²"] },
        { q: "Expand: (a + b)(a - b)", a: "a² - b²", o: ["a² + b²", "a² - b²", "ab", "2a² - b²"] },
        { q: "(2a + 3b)² ?", a: "4a² + 12ab + 9b²", o: ["4a² + 9b²", "4a² + 12ab + 9b²", "2a² + 6ab", "6a² + 3b²"] },
        { q: "(5x - 2y)² ?", a: "25x² - 20xy + 4y²", o: ["25x² - 20xy + 4y²", "25x² + 4y²", "9x² - 4xy", "10x² - 2y²"] },
        { q: "(3x + 4)(3x - 4)", a: "9x² - 16", o: ["9x² - 12x + 16", "9x² - 16", "6x² - 12", "9x² + 16"] },
        { q: "(x + 5)² ?", a: "x² + 10x + 25", o: ["x² + 5x + 25", "x² + 10x + 25", "x² + 20x + 5", "x² + 25"] },
        { q: "(2x - 7)² ?", a: "4x² - 28x + 49", o: ["4x² - 14x + 49", "4x² - 28x + 49", "2x² - 14x", "4x² + 49"] },
        { q: "(a + b + c)² includes how many terms after simplification?", a: "6", o: ["3", "4", "5", "6"] },
        { q: "(x² - y²) = ?", a: "(x - y)(x + y)", o: ["(x - y)(x + y)", "x² + y²", "2xy", "None"] }
    ]
};


// ------------------------ GAME ENGINE -----------------------------

function startGame(type) {
    questions = [...questionBank[type]];
    index = 0;
    correct = 0;

    document.getElementById("gameArea").style.display = "block";
    document.getElementById("finishBtn").style.display = "none";

    loadQuestion();
}

function loadQuestion() {
    const q = questions[index];

    document.getElementById("question").innerText = q.q;

    let html = "";

    q.o.forEach(opt => {
        html += `<button onclick="checkAnswer('${opt}')">${opt}</button>`;
    });

    document.getElementById("options").innerHTML = html;
}

function checkAnswer(answer) {
    if (answer === questions[index].a) correct++;

    index++;

    if (index >= questions.length) {
        document.getElementById("finishBtn").style.display = "block";
        document.getElementById("options").innerHTML = "";
        document.getElementById("question").innerText =
        `You scored ${correct} out of ${questions.length}`;
    } else {
        loadQuestion();
    }
}

function finishGame() {
    let reward = correct * 7; // Class 9 higher XP

    xp += reward;
    localStorage.setItem("xp", xp);

    alert(`🔥 You earned ${reward} XP!`);
    document.getElementById("xp").innerText = xp;

    document.getElementById("gameArea").style.display = "none";
}
