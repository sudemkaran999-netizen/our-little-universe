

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
        options: ["Galatasaray ❤️💛", "Fenerbahçe 💛💙", "Beşiktaş 🖤🤍"],
        correct: 0
    },
    {
        question: "İlk konuşmaya başladığımız tarih hangisi?",
        options: ["14 Kasım 2026", "11 Kasım 2026", "30 Kasım 2026"],
        correct: 1
    },
    {
        question: "Sevgili olduğumuz tarih hangisi?",
        options: ["11 Kasım 2026", "20 Kasım 2026", "14 Kasım 2026"],
        correct: 2
    },
    {
        question: "Sevgilimin sevdiği yemek hangisi?",
        options: ["Pizza", "Salçalı makarna", "Hamburger"],
        correct: 1
    },
    {
        question: "Birlikte ne yapmayı hayal ediyoruz?",
        options: [
            "Deniz kenarında oturmak 🌊",
            "Dağa tırmanmak 🏔️",
            "Alışveriş yapmak 🛍️"
        ],
        correct: 0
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
    },
    {
        question: "Sevgilimin en sevdiği takımın adı nedir?",
        options: ["Trabzonspor", "Beşiktaş", "Galatasaray"],
        correct: 2
    },
    {
        question: "İlk konuşmamız hangi ayda başladı?",
        options: ["Kasım", "Aralık", "Ekim"],
        correct: 0
    },
    {
        question: "Sevgilimin en sevdiği renk hangisiydi?",
        options: ["Sarı", "Kırmızı", "Mavi"],
        correct: 1
    },
    {
        question: "Birlikte yapmak istediğimiz şey nerede?",
        options: ["Ormanda", "Deniz kenarında", "Dağda"],
        correct: 1
    },
    {
        question: "İlk konuşmamız hangi gündü?",
        options: ["11 Kasım", "14 Kasım", "21 Kasım"],
        correct: 0
    },
    {
        question: "Sevgili olduğumuz ay hangisi?",
        options: ["Ekim", "Aralık", "Kasım"],
        correct: 2
    },
    {
        question: "Bu küçük evren kimin için hazırlandı?",
        options: ["Herkes için", "Nisa için 💙", "Kendim için"],
        correct: 1
    }
];

let currentQuestion = 0;
let quizPoints = 0;

function showQuizQuestion() {
    const question = quizQuestions[currentQuestion];

    document.getElementById("quiz-progress").textContent =
        `Soru ${currentQuestion + 1} / ${quizQuestions.length}`;

    document.getElementById("quiz-question").textContent = question.question;
    document.getElementById("quiz-feedback").textContent = "";

    const optionsBox = document.getElementById("quiz-options");
    optionsBox.innerHTML = "";

    question.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "quiz-option";
        button.textContent = option;

        button.onclick = function () {
            if (index === question.correct) {
                quizPoints++;
                document.getElementById("quiz-feedback").textContent =
                    "Doğru cevap! Beni çok iyi tanıyorsun! 💙";
            } else {
                document.getElementById("quiz-feedback").textContent =
                    "Bu sefer olmadı aşkım, tekrar deneyebiliriz! 💗";
            }

            optionsBox.querySelectorAll("button").forEach(btn => {
                btn.disabled = true;
            });

            const nextButton = document.createElement("button");
            nextButton.className = "quiz-option";
            nextButton.textContent =
                currentQuestion === quizQuestions.length - 1
                    ? "Sonucu Gör 💙"
                    : "Sonraki Soru →";

            nextButton.onclick = function () {
                currentQuestion++;

                if (currentQuestion < quizQuestions.length) {
                    showQuizQuestion();
                } else {
                    showQuizResult();
                }
            };

            optionsBox.appendChild(nextButton);
        };

        optionsBox.appendChild(button);
    });
}

function showQuizResult() {
    document.getElementById("quiz-progress").textContent = "Yarışma Tamamlandı!";

    document.getElementById("quiz-question").textContent =
        `${quizQuestions.length} sorudan ${quizPoints} doğru cevap verdin! 💙`;

    document.getElementById("quiz-options").innerHTML =
        '<button class="quiz-option" onclick="restartQuiz()">Tekrar Oyna ↻</button>';

    document.getElementById("quiz-feedback").textContent =
        quizPoints === 15
            ? "Beni benden bile iyi tanıyorsun! İyi ki sen! 💙"
            : quizPoints >= 10
                ? "Beni gerçekten çok iyi tanıyorsun! 💗"
                : "Birlikte öğreneceğimiz daha çok şey var! 💜";
}

function restartQuiz() {
    currentQuestion = 0;
    quizPoints = 0;
    showQuizQuestion();
}

document.addEventListener("DOMContentLoaded", function () {
    showQuizQuestion();
});

