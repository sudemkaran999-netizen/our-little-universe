

document.addEventListener("DOMContentLoaded", function () {

    // YILDIZLAR
    const starsContainer = document.createElement("div");
    starsContainer.id = "stars-container";
    document.body.appendChild(starsContainer);

    for (let i = 0; i < 100; i++) {
        const star = document.createElement("span");
        star.className = "star";
        star.textContent = "✦";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDelay = Math.random() * 4 + "s";
        starsContainer.appendChild(star);
    }

    // AY
    const moon = document.createElement("div");
    moon.className = "moon";
    moon.textContent = "🌙";
    document.body.appendChild(moon);

    // AÇILIŞ EKRANI
    const enterButton = document.getElementById("enter-button");
    const welcomeScreen = document.getElementById("welcome-screen");
    const mainContent = document.getElementById("main-content");

    if (enterButton && welcomeScreen && mainContent) {
        enterButton.addEventListener("click", function () {
            welcomeScreen.style.display = "none";
            mainContent.style.display = "block";
        });
    }

    // BİRLİKTE GEÇEN GÜN SAYACI
    const startDate = new Date(2026, 10, 11);
    const today = new Date();

    const start = Date.UTC(
        startDate.getFullYear(),
        startDate.getMonth(),
        startDate.getDate()
    );

    const current = Date.UTC(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    const days = Math.floor((current - start) / 86400000) + 1;

    const counter = document.getElementById("day-counter");

    if (counter) {
        counter.textContent = days >= 1 ? days : 0;
    }

});
