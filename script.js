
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

const moon = document.createElement("div");

moon.className = "moon";
moon.textContent = "🌙";

document.body.appendChild(moon);
