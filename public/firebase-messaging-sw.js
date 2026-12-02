importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js');
let config = {
        apiKey: "AIzaSyCtDDmtl3lvdrav472hTO9IaPDHBVDZC_8",
        authDomain: "ontheblock-1e3f3.firebaseapp.com",
        projectId: "ontheblock-1e3f3",
        storageBucket: "ontheblock-1e3f3.firebasestorage.app",
        messagingSenderId: "730012440135",
        appId: "1:730012440135:web:4844a8212d632cf7814362",
        measurementId: "G-E0M2HEPGDV",
 };
firebase.initializeApp(config);
const messaging = firebase.messaging();
messaging.onBackgroundMessage((payload) => {
    const notificationTitle = payload.notification.title;
    const notificationOptions = {
        body: payload.notification.body,
        icon: '/images/default/firebase-logo.png'
    };
    self.registration.showNotification(notificationTitle, notificationOptions);
});
