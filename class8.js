let xp = parseInt(localStorage.getItem("xp")) || 0;
let questions = [];
let index = 0;
let correct = 0;

document.getElementById("xp").innerText = xp;

// ------------------------ QUESTION BANK ------------------------------

const questionBank = {
    linear: [
        { q: "Solve: 5x - 7 = 2x + 8", a: "5", o: ["3", "5", "7", "6"] },
        { q: "Solve: 3(2x - 4) = 18", a: "7", o: ["6", "7", "5", "9"] },
        { q: "Solve: 9x - 15 = 3x + 21", a: "6", o: ["5", "6", "4", "7"] },
        { q: "Solve: 4(x + 3) = 28", a: "4", o: ["4", "5", "3", "6"] },
        { q: "Solve: 2x/3 + 5 = 11", a: "9", o: ["6", "9", "12", "3"] },
        { q: "Solve: 7x + 14 = 63", a: "7", o: ["6", "7", "5", "9"] },
        { q: "Solve: 8x - 2 = 3x + 23", a: "5", o: ["4", "6", "5", "7"] },
        { q: "Solve: 10x + 10 = 110", a: "10", o: ["8", "9", "10", "11"] },
        { q: "Solve: 12x - 18 = 6x + 12", a: "5", o: ["4", "5", "6", "7"] },
        { q: "Solve: 15x + 5 = 50", a: "3", o: ["2", "3", "5", "6"] }
    ],

    exponents: [
        { q: "Evaluate: 2⁵", a: "32", o: ["16", "32", "64", "48"] },
        { q: "Solve: 3³ × 3²", a: "243", o: ["81", "243", "162", "121"] },
        { q: "Evaluate: (5²)²", a: "625", o: ["125", "525", "625", "725"] },
        { q: "Simplify: 7³ ÷ 7", a: "49", o: ["7", "14", "49", "343"] },
        { q: "Evaluate: 4⁴", a: "256", o: ["64", "128", "256", "512"] },
        { q: "Solve: 10³", a: "1000", o: ["100", "1000", "10000", "5000"] },
        { q: "Evaluate: (2⁴)(2²)", a: "64", o: ["32", "64", "128", "16"] },
        { q: "Simplify: 9²", a: "81", o: ["81", "72", "90", "99"] },
        { q: "Solve: 6³", a: "216", o: ["210", "216", "200", "300"] },
        { q: "Evaluate: (3²)³", a: "729", o: ["243", "512", "729", "656"] }
    ],

    mensuration: [
        { q: "Area of triangle with base 12cm & height 15cm?", a: "90 cm²", o: ["80 cm²", "90 cm²", "100 cm²", "75 cm²"] },
        { q: "Volume of cube with side 6cm?", a: "216 cm³", o: ["125", "200", "216", "300"] },
        { q: "Circumference of circle radius 7cm?", a: "44 cm", o: ["44 cm", "22 cm", "55 cm", "33 cm"] },
        { q: "Area of circle radius 10cm?", a: "314 cm²", o: ["200", "314", "280", "350"] },
        { q: "Perimeter of rectangle 12×8 cm?", a: "40 cm", o: ["30", "40", "36", "48"] },
        { q: "CSA of cylinder r=7, h=10?", a: "440 cm²", o: ["300", "440", "350", "280"] },
        { q: "Area of trapezium (a=10,b=16,h=7)?", a: "91 cm²", o: ["91", "105", "70", "84"] },
        { q: "Diagonal of square side 10cm?", a: "14.14 cm", o: ["10", "14", "14.14 cm", "12"] },
        { q: "Area of rhombus diagonals 12 & 16?", a: "96 cm²", o: ["100", "96", "110", "120"] },
        { q: "Volume of cuboid 8×5×4?", a: "160 cm³", o: ["180", "150", "160", "200"] }
    ],

    quadrilaterals: [
        { q: "Sum of angles of quadrilateral?", a: "360°", o: ["180°", "270°", "360°", "540°"] },
        { q: "A parallelogram has one angle 60°. Opposite angle is?", a: "60°", o: ["120°", "90°", "60°", "30°"] },
        { q: "Diagonal of rectangle: 8×6?", a: "10", o: ["12", "10", "14", "8"] },
        { q: "Square side 9 → Perimeter?", a: "36", o: ["18", "36", "27", "45"] },
        { q: "Rhombus all sides?", a: "Equal", o: ["Equal", "Not equal", "2 equal", "Depends"] },
        { q: "In parallelogram, opposite sides are?", a: "Equal", o: ["Equal", "Unequal", "Random", "Parallel only"] },
        { q: "A trapezium has how many parallel sides?", a: "1 pair", o: ["2", "1 pair", "0", "3"] },
        { q: "Kite has how many equal sides?", a: "2 pairs", o: ["1", "2 pairs", "3", "0"] },
        { q: "Square is a?", a: "Regular quadrilateral", o: ["Irregular", "Parallelogram", "Regular quadrilateral", "Trapezium"] },
        { q: "Angles of rectangle?", a: "90°", o: ["45°", "60°", "90°", "120°"] }
    ],

    data: [
        { q: "Mean of: 10, 20, 30?", a: "20", o: ["15", "20", "25", "30"] },
        { q: "Median of: 3,9,12,15,18?", a: "12", o: ["9", "12", "15", "18"] },
        { q: "Mode of: 2,4,4,6,6,6?", a: "6", o: ["2", "4", "6", "8"] },
        { q: "Range of: 5,11,20,40?", a: "35", o: ["20", "35", "40", "15"] },
        { q: "Mean of first 5 even numbers?", a: "6", o: ["5", "6", "8", "7"] },
        { q: "Median of: 4,8,12,16?", a: "10", o: ["8", "10", "12", "14"] },
        { q: "Mode of: 1,2,2,3,4,4,4?", a: "4", o: ["3", "4", "2", "1"] },
        { q: "Range: 50,60,80,100?", a: "50", o: ["40", "50", "60", "80"] },
        { q: "Mean: 7,14,21,28?", a: "17.5", o: ["14", "17.5", "20", "18"] },
        { q: "Median of: 2,4,6,8,10?", a: "6", o: ["4", "6", "8", "10"] }
    ]
};

// ------------------------ GAME FUNCTIONS -----------------------------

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

function checkAnswer(selected) {
    if (selected === questions[index].a) correct++;

    index++;

    if (index >= questions.length) {
        document.getElementById("finishBtn").style.display = "block";
        document.getElementById("options").innerHTML = "";
        document.getElementById("question").innerText =
            `You answered ${correct} out of ${questions.length}`;
    } else {
        loadQuestion();
    }
}

function finishGame() {
    let reward = correct * 5;

    xp += reward;
    localStorage.setItem("xp", xp);

    alert(`⭐ You earned ${reward} XP!`);
    document.getElementById("xp").innerText = xp;

    document.getElementById("gameArea").style.display = "none";
}
