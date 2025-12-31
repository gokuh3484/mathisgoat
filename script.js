/* ---------------------------------------------------------
   MATH MASTERY – MAIN SCRIPT FOR HOMEPAGE
   Fully supports all functions inside your HTML file
--------------------------------------------------------- */

// ====== USER DATA (XP, LEVEL, USERNAME) ====== //
let xp = parseInt(localStorage.getItem("xp")) || 0;
let level = Math.floor(xp / 100) + 1;
let username = localStorage.getItem("username");


// ====== FIRST-TIME USERNAME PROMPT ====== //
if (!username) {
    const nameInput = prompt("Enter your name to start:");
    if (nameInput && nameInput.trim() !== "") {
        username = nameInput.trim();
        localStorage.setItem("username", username);
    }
}


// ====== UPDATE XP + LEVEL ON SCREEN ====== //
function updateUserHUD() {
    const xpEl = document.getElementById("xp");
    const levelEl = document.getElementById("level");

    if (xpEl) xpEl.textContent = xp;
    if (levelEl) levelEl.textContent = level;
}

updateUserHUD();


// ====== XP + LEVEL SYSTEM ====== //
function addXP(amount) {
    xp += amount;
    localStorage.setItem("xp", xp);

    level = Math.floor(xp / 100) + 1;
    updateUserHUD();
}

function resetXP() {
    xp = 0;
    localStorage.setItem("xp", xp);
    level = 1;
    updateUserHUD();
}


// Make functions available globally
window.addXP = addXP;
window.resetXP = resetXP;


// ====== DASHBOARD POPUP (linked to icon) ====== //
function showDashboard() {
    alert(
        `Dashboard\n\n` +
        `Name: ${username}\n` +
        `Level: ${level}\n` +
        `XP: ${xp}\n\n` +
        `Play games in each class to earn more XP!`
    );
}

window.showDashboard = showDashboard;


// ====== INTERACTIVE CARD ANIMATION ====== //
document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("mouseover", () => {
        card.style.transform = "translateY(-10px)";
        card.style.boxShadow = "0 12px 30px rgba(0,0,0,0.2)";
    });

    card.addEventListener("mouseout", () => {
        card.style.transform = "translateY(0)";
        card.style.boxShadow = "0 8px 20px rgba(0,0,0,0.1)";
    });
});


// ====== STUDY PLAN PREVIEW (Homepage Section) ====== //
function loadStudyPlanPreview() {
    const previewText = document.getElementById("plan-text");
    if (!previewText) return; // exists only on homepage

    const hours = localStorage.getItem("study_hours");
    const days = localStorage.getItem("study_days");

    if (hours && days) {
        previewText.textContent =
            `Your plan: Study ${hours} hour(s) per day for ${days} days every week.`;
    }
}

loadStudyPlanPreview();


// ====== GLOBAL FUNCTION FOR FUTURE GAMES ====== //
window.rewardUser = function (amount) {
    addXP(amount);
    alert(`🎉 You earned ${amount} XP!`);
};


// ====== DEBUG INFO ====== //
console.log("Math Mastery script.js loaded successfully.");
