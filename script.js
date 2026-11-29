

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

// FLOWER GARDEN MESSAGES

function showFlowerMessage(flower) {
    const messageBox = document.getElementById("flower-message");

    const messages = {
        lotus: "🪷 Senin güzelliğin, en karanlık gecede bile parlayan bir yıldız gibi. İyi ki varsın. 💙",

        kasim: "🌼 Her mevsimin ayrı bir güzelliği var ama benim en sevdiğim mevsim, senin olduğun mevsim.",

        lilyum: "🌷 Bu çiçek sana küçük bir hatırlatma: Sen benim için çok özelsin. 💙"
    };

    if (messageBox && messages[flower]) {
        messageBox.innerHTML = `
            <span>💙</span>
            <p>${messages[flower]}</p>
        `;

        messageBox.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
}

/* LOVE CENTER */

function sendLove() {
    const messages = [
        "İyi ki hayatımdasın. 💙",
        "Bu küçük evrenin en güzel yıldızı sensin. ⭐",
        "Sana söyleyecek güzel sözlerim hiç bitmeyecek. 🌙",
        "Her gün seni biraz daha tanımak çok güzel. 💗",
        "Seninle paylaşacağımız daha çok güzel anımız olsun. 🪷"
    ];

    const randomIndex = Math.floor(Math.random() * messages.length);

    const messageBox = document.getElementById("love-message");
    const animationBox = document.getElementById("heart-animation");

    if (messageBox && animationBox) {
        messageBox.textContent = messages[randomIndex];

        animationBox.textContent = "💗 💙 💜 💗 💙";

        setTimeout(function () {
            animationBox.textContent = "";
        }, 2500);
    }
}

/* DIGITAL LOVE JAR */

function openLoveJar() {

    const messages = [
        "Bugün de iyi ki varsın. 💙",
        "Seninle keşfedilecek daha çok güzel şey var. 🌙",
        "Bir gün bütün bu hayallerimizi yaşayacağız. ✨",
        "Bu küçük evrenin en güzel yıldızı sensin. ⭐",
        "Sana anlatacağım daha çok hikâyem var. 💌",
        "Her güzel dileğimin içinde sen varsın. 🪷",
        "Gelecekteki güzel anılarımıza şimdiden selam olsun. 💗",
        "İyi ki yollarımız kesişmiş. 💙"
    ];

    const randomIndex = Math.floor(Math.random() * messages.length);

    const messageBox = document.getElementById("jar-message");

    if (messageBox) {
        messageBox.textContent = messages[randomIndex];
    }
}

const quizQuestions = [
    {
        question: "Sevgilimin en sevdiği renk hangisi?",
        options: ["💙 Mavi", "❤️ Kırmızı", "💜 Mor"],
        correct: 1
    },
    {
        question: "Sevgilimin tuttuğu takım hangisi?",
        options: ["Fenerbahçe", "Galatasaray", "Beşiktaş"],
        correct: 1
    },
    {
        question: "İlk konuşmaya başladığımız tarih hangisi?",
        options: ["11 Kasım 2026", "14 Kasım 2026", "21 Kasım 2026"],
        correct: 0
    },
    {
        question: "Sevgili olduğumuz tarih hangisi?",
        options: ["11 Kasım 2026", "14 Kasım 2026", "30 Kasım 2026"],
        correct: 1
    },
    {
        question: "Sevgilimin sevdiği yemek hangisi?",
        options: ["Pizza", "Salçalı makarna", "Hamburger"],
        correct: 1
    },
    {
        question: "Birlikte yapmayı en çok istediğimiz şey hangisi?",
        options: [
            "Dağa tırmanmak 🏔️",
            "Deniz kenarında oturmak 🌊",
            "Alışveriş yapmak 🛍️"
        ],
        correct: 1
    },
    {
        question: "Sevgilimin kullandığı kalp rengi hangisi?",
        options: ["❤️ Kırmızı", "💜 Mor", "💙 Mavi"],
        correct: 2
    },
    {
        question: "Sevgilimin bana hitap şekli hangisi?",
        options: ["Canım", "Aşkım", "Tatlım"],
        correct: 1
    }
];


