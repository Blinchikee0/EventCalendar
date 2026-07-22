/*
 * firebase-config.js
 * ───────────────────────────────────────────────────────────────
 * Вставьте сюда конфигурацию вашего проекта Firebase.
 *
 * Как получить:
 *   1. Откройте https://console.firebase.google.com/ и создайте проект.
 *   2. Project settings → General → «Your apps» → Web (</>) → зарегистрируйте
 *      приложение. Firebase покажет объект firebaseConfig — скопируйте его сюда.
 *   3. Build → Firestore Database → Create database (можно «test mode» на старте).
 *
 * Пока значения остаются заглушками ("PASTE_...") — календарь работает
 * на localStorage вашего браузера. Как только вставите реальные ключи,
 * события начнут сохраняться в облаке Firestore и синхронизироваться
 * между устройствами в реальном времени.
 *
 * Примечание: эти ключи предназначены для клиента и не являются секретом —
 * доступ к данным ограничивается правилами безопасности Firestore, а не ключом.
 */
window.FIREBASE_CONFIG = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};

// Название коллекции Firestore, где хранятся события.
window.FIREBASE_COLLECTION = "events";
