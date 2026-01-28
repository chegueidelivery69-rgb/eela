importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js');

firebase.initializeApp({
  apiKey: 'AIzaSyDp58F_Sdf-CrcwUb8ZizIV7zCVEjIB1FI',
  authDomain: 'to-chegando-motoboy-24b4a.firebaseapp.com',
  projectId: 'to-chegando-motoboy-24b4a',
  storageBucket: 'to-chegando-motoboy-24b4a.firebasestorage.app',
  messagingSenderId: '491950036407',

  // ⚠️ ESSE VALOR VOCÊ PEGA NO FIREBASE (APP WEB)
  appId: '1:491950036407:web:COLE_AQUI_O_APP_ID_WEB'
});

const messaging = firebase.messaging();

messaging.setBackgroundMessageHandler(function (payload) {
  const title = payload.notification?.title ?? 'Nova notificação';
  const options = {
    body: payload.notification?.body ?? '',
    data: payload.data,
  };

  return self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
      if (clientList.length > 0) {
        return clientList[0].focus();
      }
      return clients.openWindow('/');
    })
  );
});
