const firebaseConfig = {
  apiKey: "AIzaSyCq7_HVF8S3Pe7YWGMZ_opQCm1UeUbUIas",
  authDomain: "our-little-universe-749f5.firebaseapp.com",
  projectId: "our-little-universe-749f5",
  storageBucket: "our-little-universe-749f5.firebasestorage.app",
  messagingSenderId: "170972399812",
  appId: "1:170972399812:web:50185b4d08f30981c56191"
};
importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js");

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    const title = payload.notification?.title || "Our Little Universe 💙";

    const options = {
        body: payload.notification?.body || "Sana yeni bir mesaj var. 💌",
        icon: "/Göz%20Kırpan%20Hello%20Kitty%20ve%20Pembe%20Fiyonk.png"
    };

    self.registration.showNotification(title, options);
});
