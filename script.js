
const firebaseConfig = {
apiKey: "AIzaSyCq7_HVF8S3Pe7YWGMZ_opQCm1UeUbUIas",
    authDomain: "our-little-universe-749f5.firebaseapp.com",
    projectId: "our-little-universe-749f5",
    storageBucket: "our-little-universe-749f5.firebasestorage.app",
    messagingSenderId: "170972399812",
    appId: "1:170972399812:web:50185b4d08f30981c56191"
};

const firebaseApp = firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();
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
       image: "Pembe Kalpli Sevimli Kedi.png",
        message: `Sevgilim,

Bugün bizim ilk ayımız. Belki takvimde yalnızca bir ay geçti ama seninle konuştuğum, güldüğüm ve seni tanıdığım her gün benim için ayrı bir anıya dönüştü. Bazen bir insanın hayatına girmesiyle günlerin nasıl güzelleşebildiğini seninle anlıyorum.

Henüz birlikte yaşayacağımız çok fazla şey var. Keşfedeceğimiz yerler, edeceğimiz sohbetler, çekeceğimiz fotoğraflar ve yıllar sonra hatırlayıp gülümseyeceğimiz anılar... Bu ilk ayımızın, güzel bir hikâyenin başlangıcı olmasını diliyorum.

İyi ki yollarımız kesişmiş. İyi ki biz. 💙`
    },
    {
        date: "2027-01-14",
        title: "2. Ayımız",
      image: "Pembe Lalelerle Sevimli Hello Kitty.png",
        message: `Sevgilim,

Yeni bir yılın içindeyiz ve bu yılın güzel anılarından birçoğunda senin de olacağını düşünmek beni mutlu ediyor. Seni tanıdıkça küçük ayrıntılarını, sevdiğin şeyleri ve seni gülümseten anları öğreniyorum. Bunların hepsi benim için çok değerli.

Umarım bu yıl birlikte yeni yerler keşfeder, bol bol fotoğraf çeker, bazen hiçbir plan yapmadan sadece sohbet ederiz. Birlikte geçireceğimiz sıradan günlerin bile özel olmasını istiyorum.

İkinci ayımız kutlu olsun. Daha anlatacak çok hikâyemiz var. 🎀`
    },
    {
        date: "2027-02-14",
        title: "3. Ayımız",
       image: "Pembe Yıldızlı Gecede Hello Kitty.png",
        message: `Sevgilim,

Üçüncü ayımıza geldik. Seninle ilgili öğrendiğim her yeni şey, seni biraz daha yakından tanımamı sağlıyor. Bazen aynı şeylere gülmemiz, bazen aynı şarkıları sevmemiz, bazen de küçücük bir ayrıntıda ortak nokta bulmamız beni çok mutlu ediyor.

Birlikte geçirdiğimiz zamanın kıymetini bilmek istiyorum. Güzel günlerimizde de zorlandığımız zamanlarda da birbirimizi dinleyebilmeyi, anlamaya çalışmayı ve yan yana durmayı diliyorum.

İyi ki hayatımda böyle güzel bir yerin var. Seni çok seviyorum. 💗`
    },
    {
        date: "2027-03-14",
        title: "4. Ayımız",
      image: "Dantelli Pembe Kurdeleli Sevimli Kedi.png",
        message: `Sevgilim,

Dört ay... Zamanın nasıl geçtiğini bazen gerçekten anlamıyorum. Seninle konuştuğum günlerin, paylaştığımız küçük şeylerin ve birlikte kurduğumuz hayallerin benim için ne kadar değerli olduğunu bilmeni istiyorum.

Bir gün deniz kenarında yan yana oturup uzun uzun sohbet etmeyi hayal ediyorum. Belki sevdiğimiz şarkılar çalar, belki gün batımını izleriz. Büyük planlara gerek kalmadan, sadece birlikte olduğumuz için güzel gelen bir gün olsun istiyorum.

Dördüncü ayımız kutlu olsun. Birlikte daha nice güzel anıya... 🌙`
    },
    {
        date: "2027-04-14",
        title: "5. Ayımız",
      image: "Sevimli Kış Gecesi Sarılması.png",
        message: `Sevgilim,

Beşinci ayımıza geldik ve sana söylemek istediğim bir şey var: Hayatın içindeki küçük mutlulukları seninle paylaşmayı çok seviyorum. Gün içinde yaşadığım bir şeyi sana anlatmak, senin gününü dinlemek ve bazen hiçbir sebep yokken birbirimize gülümsemek benim için çok kıymetli.

Umarım zaman geçtikçe birbirimizi daha iyi tanırız. Birbirimizin hayallerini, korkularını, sevdiği şeyleri ve küçük alışkanlıklarını öğreniriz. Her gün birbirimize yeni bir şey katabiliriz.

Seninle kurduğum güzel hayaller için teşekkür ederim. İyi ki varsın. 💙`
    },
    {
        date: "2027-05-14",
        title: "6. Ayımız",
       image: "Sakura Gölünde Hello Kitty.png",
        message: `Sevgilim,

Bugün altı ayımız doluyor. Yarım yıl... Birlikte biriktirdiğimiz anıları düşündüğümde yüzümde kocaman bir gülümseme oluşuyor. İlk konuşmalarımızdan bugüne kadar geçen zamanda hayatımda ne kadar güzel bir yer edindiğini anlatmak kolay değil.

Birlikte daha çok yemek yapalım, yeni yerler keşfedelim, fotoğraflar çekelim ve bazen sadece evde oturup sevdiğimiz şeylerle vakit geçirelim. Hayallerimizin hepsini bir günde gerçekleştirmemize gerek yok; önümüzde onları yaşayacağımız daha çok zaman olsun.

Altı ayımız kutlu olsun. Seni çok seviyorum. ✨`
    },
    {
        date: "2027-06-14",
        title: "7. Ayımız",
        image: "Hello Kitty’nin Pastel Gün Batımı Kumsalı.png",
        message: `Sevgilim,

Yedinci ayımız... Her ayın kendine ait bir güzelliği var ve bugün yeni bir anımızı kutluyoruz. Seninle ilgili sevdiğim şeylerden biri de en küçük ayrıntıların bile bazen günümü güzelleştirebilmesi.

Umarım önümüzdeki aylarda birlikte çok güleriz, yeni şeyler deneriz ve güzel anılar biriktiririz. Birbirimize karşı anlayışımızı hiç kaybetmeyelim. Çünkü benim için güzel bir ilişkinin en önemli parçalarından biri, iki kişinin birbirini gerçekten dinlemesi ve önemsemesi.

Bugün de iyi ki sen diyorum. İyi ki biz. 🎀`
    },
    {
        date: "2027-07-14",
        title: "8. Ayımız",
image: "Gün Batımında Denizkızı Kitty.png",
        message: `Sevgilim,

Sekizinci ayımıza ulaştık. Bazen geleceği düşündüğümde aklıma birlikte yapabileceğimiz o kadar çok şey geliyor ki... Gezmek istediğimiz yerler, denemek istediğimiz yemekler, dinleyeceğimiz şarkılar ve çekilecek fotoğraflar.

Birlikte yaşadığımız her güzel anın değerini bilmek istiyorum. Her şeyin kusursuz olmasına gerek yok. Bazen planlarımız değişebilir, bazen yorulabiliriz. Önemli olan birbirimize karşı dürüst, nazik ve anlayışlı kalabilmek.

Yeni ayımız bize güzellikler getirsin. Seni seviyorum. 💗`
    },
    {
        date: "2027-08-14",
        title: "9. Ayımız",
       image: "Galaktik Hello Kitty’nin Yıldızlı Rüyası.png",
        message: `Sevgilim,

Dokuz ay oldu. Seninle tanışmış olmanın hayatımdaki güzel tesadüflerden biri olduğunu düşünüyorum. Birbirimizi tanımaya devam etmek, yeni ortak noktalar keşfetmek ve birlikte yeni anılar oluşturmak bana çok güzel geliyor.

Bir gün bu mektupların hepsini tekrar okuyacağımızı düşünüyorum. Belki o zaman bazı cümlelere gülümser, bazı anıları yeniden hatırlarız. Şimdiden o günü hayal etmek bile güzel.

Bugün sana yeniden söylemek istiyorum: Varlığın benim için çok değerli. İyi ki hayatımdasın. 💙`
    },
    {
        date: "2027-09-14",
        title: "10. Ayımız",
       image: "Hello Kitty’nin Pembe 10. Yaş Kutlaması.png",
        message: `Sevgilim,

Onuncu ayımız kutlu olsun. Birlikte geçirdiğimiz zamanın içinde ne çok küçük anı biriktiğini düşünüyorum. Bazen bir mesaj, bazen bir şarkı, bazen de sadece birbirimizi merak etmek... Hepsi bizim hikâyemizin bir parçası.

Dilerim birbirimizin yanında kendimiz gibi olabildiğimiz, düşüncelerimizi rahatça paylaşabildiğimiz ve birlikte büyüyebildiğimiz bir ilişki yaşarız. Sana anlatacaklarımın, seninle paylaşmak istediğim hayallerimin hiç bitmemesini diliyorum.

Birlikte yazdığımız hikâyenin bu sayfası da çok güzel olsun. 🌷`
    },
    {
        date: "2027-10-14",
        title: "11. Ayımız",
        image: "Pembe Aşk Mektuplarıyla Hello Kitty.png",
        message: `Sevgilim,

Birinci yılımıza yalnızca bir ay kaldı. Bunu düşünmek bile bana heyecan veriyor. Bir yıl önce henüz birbirimizi yeni tanıyorduk. Şimdi ise birlikte kutladığımız aylarımız, paylaştığımız anılarımız ve geleceğe dair hayallerimiz var.

Bu mektupları senin için hazırlarken her ay sana küçük bir sürpriz bırakmak istedim. Umarım her birini açtığında yüzünde küçük de olsa bir gülümseme oluşur. Çünkü bunların her biri sana söylemek istediğim güzel şeylerin bir parçası.

Sonraki mektubumuzda birinci yılımızı kutlayacağız. Seni çok seviyorum. ✨`
    },
    {
        date: "2027-11-14",
        title: "1. Yılımız",
      image: "12. Ayın Kawaii Prensesi.png",
        message: `Sevgilim,

Bugün tam bir yıl oldu. On iki ay, on iki mektup ve birlikte biriktirdiğimiz kocaman bir anı defteri... Bu son mektubu açarken umarım geçen bütün ayları ve bu küçük sürprizleri hatırlarsın.

Bir yıl boyunca birbirimizi tanıdık, paylaştık, güldük ve kendi hikâyemizi yazdık. Benim dileğim, bundan sonra da birbirimize karşı sevgimizi ve saygımızı korumamız. Birlikte daha nice yeni başlangıçlar yapmamız, yeni yerler görmemiz ve yıllar sonra dönüp baktığımızda güzel anılarla dolu bir geçmişimizin olması.

Birinci yılımız kutlu olsun. Bu on iki mektup hikâyemizin yalnızca ilk bölümü olsun. İyi ki sen, iyi ki biz. Seni çok seviyorum. 💙`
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
           <img src="${letter.image}" alt="Hello Kitty">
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
/* BİLDİRİM İZNİ */

async function enableNotifications() {
    if (!("Notification" in window)) {
        alert("Tarayıcın bildirimleri desteklemiyor.");
        return;
    }

    try {
        const permission = await Notification.requestPermission();

        if (permission !== "granted") {
            alert("Bildirim izni verilmedi.");
            return;
        }

        const registration = await navigator.serviceWorker.register(
            "/our-little-universe/firebase-messaging-sw.js"
        );

        const token = await messaging.getToken({
            vapidKey: "BM-eE_cKRk6m5Rh43JCMTGac5nNYi69FgJmI1wCGghMfWzAeNbyRtIy4UW_69YlSPOP_LH6lomkOHjtO6wBm-XM",
            serviceWorkerRegistration: registration
        });

        if (token) {
            console.log("Bildirim cihaz kaydı başarılı.");
            alert("Bildirim kaydın oluşturuldu! 💙");
        } else {
            alert("Bildirim cihaz kaydı oluşturulamadı.");
        }

    } catch (error) {
        console.error("Bildirim hatası:", error);
        alert("Bildirim kurulurken bir hata oluştu.");
    }
}

    Notification.requestPermission().then((permission) => {
        if (permission === "granted") {
            alert("Bildirim izni açıldı! 💙");
        } else {
            alert("Bildirim izni verilmedi.");
        }
    });
}
/* DUYGU DURUMU BÖLÜMÜ */

let selectedMoodUser = "";

const moodList = [
    { emoji: "💗", text: "Seni çok özledim." },
    { emoji: "🫂", text: "Keşke şu an yanımda olsan." },
    { emoji: "🥺", text: "Biraz ilgiye ihtiyacım var." },
    { emoji: "💙", text: "Bugün çok mutluyum." },
    { emoji: "🌧️", text: "Bugün biraz üzgünüm." },
    { emoji: "🌙", text: "Biraz yorgunum." },
    { emoji: "💌", text: "Sana güzel bir şey söylemek istiyorum." },
    { emoji: "🎵", text: "Bugün sesini duymak istiyorum." }
];

function selectMoodUser(name) {
    selectedMoodUser = name;

    const options = document.getElementById("mood-options");
    const result = document.getElementById("mood-result");

    result.innerHTML = "";

    options.innerHTML = "<h3>Bugün nasıl hissediyorsun? 💙</h3>";

    moodList.forEach((mood, index) => {
        const button = document.createElement("button");

        button.textContent = mood.emoji + " " + mood.text;

        button.onclick = function () {
            chooseMood(index);
        };

        options.appendChild(button);
    });
}

function chooseMood(index) {
    const mood = moodList[index];
    const result = document.getElementById("mood-result");

    const now = new Date();

    const time = now.toLocaleTimeString("tr-TR", {
        hour: "2-digit",
        minute: "2-digit"
    });

    result.innerHTML = `
        <h3>${mood.emoji} Duygu Durumun</h3>
        <p><strong>${selectedMoodUser}</strong></p>
        <p>${mood.text}</p>
        <small>Bugün saat ${time}</small>
    `;
}
