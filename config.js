// Odamız ayarları — kurulumda sadece bu dosyayı düzenlemen yeterli.
window.ODAMIZ_CONFIG = {
  // Firebase web uygulaması bilgileri:
  // Firebase konsolu → Proje ayarları → Genel → "Uygulamalarınız" → Web uygulaması → SDK kurulumu ve yapılandırması → Config
  // null bırakırsan uygulama "deneme modunda" çalışır: veriler sadece o cihazda kalır, kimseyle paylaşılmaz.
  firebase: {
    apiKey: "AIzaSyCpH_QzRsGeovNr8DQVUUCVemQx4fq6fA8",
    authDomain: "odamiz-53580.firebaseapp.com",
    projectId: "odamiz-53580",
    storageBucket: "odamiz-53580.firebasestorage.app",
    messagingSenderId: "1044515342570",
    appId: "1:1044515342570:web:1fa614ad09e83b04e0af93",
    measurementId: "G-X3QX3ZTGG6"
  },

  /* Örnek (kendi değerlerinle değiştir, sonra yukarıdaki "firebase: null," satırını sil):
  firebase: {
    apiKey: "AIza...",
    authDomain: "odamiz-12345.firebaseapp.com",
    projectId: "odamiz-12345",
    storageBucket: "odamiz-12345.firebasestorage.app",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abcdef123456"
  },
  */

  // İstersen oda kurma ekranında hazır gelsin. Repo herkese açıksa gerçek isim yazmamanı öneririm.
  defaultRoomName: "",
  defaultNames: [],
};
