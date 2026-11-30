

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
showLoveKitty();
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
                    "Bu sefer olmadı aşkım! 💗";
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
    document.getElementById("quiz-progress").textContent =
        "Yarışma Tamamlandı!";

    document.getElementById("quiz-question").textContent =
        `${quizQuestions.length} sorudan ${quizPoints} doğru cevap verdin! 💙`;

    document.getElementById("quiz-options").innerHTML =
        '<button class="quiz-option" onclick="restartQuiz()">Tekrar Oyna ↻</button>';

    document.getElementById("quiz-feedback").textContent =
        quizPoints === quizQuestions.length
            ? "Beni benden bile iyi tanıyorsun! 💙"
            : quizPoints >= 5
                ? "Beni gerçekten iyi tanıyorsun! 💗"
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

function openSecretUniverse() {
    const password = document.getElementById("secret-password").value
        .trim()
        .toLocaleLowerCase("tr-TR");

    const error = document.getElementById("secret-error");
    const message = document.getElementById("secret-message");

    if (password === "bebeğim") {
        error.textContent = "";
        message.style.display = "block";
    } else {
        error.textContent = "Bir daha düşün bakalım... 💗";
        message.style.display = "none";
    }
}
function showLoveKitty() {
    const kitty = document.createElement("div");
    kitty.className = "love-kitty-pop";

    kitty.innerHTML = `
        <img src="Göz Kırpan Hello Kitty ve Pembe Fiyonk.png" alt="Hello Kitty">
        <span>💗</span>
    `;

    document.body.appendChild(kitty);

    setTimeout(() => {
        kitty.remove();
    }, 3000);
}

/* AYLIK GELECEK MEKTUPLARI */

const monthlyLetters = [
    {
        date: "2026-12-14",
        title: "1. Ayımız",
        message: "Birlikte geçirdiğimiz ilk ayımız... Seninle daha nice güzel aylara. 💙"
    },
    {
        date: "2027-01-14",
        title: "2. Ayımız",
        message: "Yeni bir yıl ve seninle biriktireceğimiz yepyeni anılar... 🎀"
    },
    {
        date: "2027-02-14",
        title: "3. Ayımız",
        message: "Her geçen gün seni daha yakından tanımak çok güzel. 💗"
    },
    {
        date: "2027-03-14",
        title: "4. Ayımız",
        message: "Umarım bugün birlikte gülümseyeceğimiz güzel bir gün olur. 🌙"
    },
    {
        date: "2027-04-14",
        title: "5. Ayımız",
        message: "Seninle daha keşfedeceğimiz çok güzel şey var. 💙"
    },
    {
        date: "2027-05-14",
        title: "6. Ayımız",
        message: "Yarım yıl... Birlikte daha nice güzel günlere. ✨"
    },
    {
        date: "2027-06-14",
        title: "7. Ayımız",
        message: "Seninle geçen her ayın ayrı bir güzelliği var. 🎀"
    },
    {
        date: "2027-07-14",
        title: "8. Ayımız",
        message: "Birlikte yazacağımız daha çok hikâye var. 💗"
    },
    {
        date: "2027-08-14",
        title: "9. Ayımız",
        message: "Bugün de iyi ki yollarımız kesişmiş diyorum. 💙"
    },
    {
        date: "2027-09-14",
        title: "10. Ayımız",
        message: "Seninle biriktirdiğimiz anılar benim için çok kıymetli. 🌷"
    },
    {
        date: "2027-10-14",
        title: "11. Ayımız",
        message: "Birinci yılımıza çok az kaldı. Seninle olmak çok güzel. ✨"
    },
    {
        date: "2027-11-14",
        title: "1. Yılımız",
        message: "Bir yıl! İyi ki sen, iyi ki biz. Birlikte daha nice yıllara. 💙"
    }
];

function renderMonthlyLetters() {
    const grid = document.getElementById("monthly-letter-grid");
    if (!grid) return;

    grid.innerHTML = "";

    monthlyLetters.forEach((letter, index) => {
        const card = document.createElement("button");
        const today = new Date();
        const [year, month, day] = letter.date.split("-").map(Number);
        const letterDate = new Date(year, month - 1, day);
        const isUnlocked = today >= letterDate;

        card.className = "monthly-envelope";
        card.disabled = !isUnlocked;

        card.innerHTML = `
            <span class="envelope-icon">${isUnlocked ? "💌" : "🔒"}</span>
            <h3>${letter.title}</h3>
            <p>${isUnlocked ? "Mektubunu aç" : "Açılacağı günü bekliyor..."}</p>
        `;

        if (isUnlocked) {
            card.onclick = () => openMonthlyLetter(index);
        }

        grid.appendChild(card);
    });
}

function openMonthlyLetter(index) {
    const letter = monthlyLetters[index];
    const content = document.getElementById("monthly-letter-content");

    if (!letter || !content) return;

    content.innerHTML = `
        <div class="opened-letter">
            <img src="Göz Kırpan Hello Kitty ve Pembe Fiyonk.png"
                 alt="Hello Kitty">
            <h2>${letter.title} 💗</h2>
            <p>${letter.message}</p>
            <p>İyi ki sen, iyi ki biz. 💙</p>
        </div>
    `;

    content.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

document.addEventListener("DOMContentLoaded", renderMonthlyLetters);
