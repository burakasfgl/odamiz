# Odamız 🚪✨

Yurt odası için küçük, açık kaynak bir uygulama: **tuvalet nöbeti sırası** ve **oylamalı oda kuralları**.
Telefonda da bilgisayarda da tarayıcıdan açılır, ana ekrana eklenince uygulama gibi çalışır.

Herkes kendi cihazından, kendi internetinden (yurt Wi‑Fi'ı, mobil veri, ev) girer; aynı ağda olmak gerekmez.
Uygulama internette (GitHub Pages vb.) durur, veriler Firebase'de tutulur. Biri bir şeye bastığında diğerlerinin ekranı anında güncellenir.

## Neler var?

**Nöbet**
- Sıra kimde, son gün ne zaman, kaç gün kaldı / kaç gün gecikti
- **Temizlendi** butonu: sıra otomatik olarak bir sonraki kişiye geçer (yanlışlıkla basılırsa *Geri al*)
- **Takas et**: o hafta müsait olmayan biri sırasını başkasıyla değiştirir
- **Hatırlat**: nöbetçiye WhatsApp'tan hazır mesaj gönderir
- Sıradakiler listesi (tahmini tarihlerle) ve "kim kaç kez temizledi" tablosu
- Nöbet sıklığı: her gün / 2 günde bir / 3 günde bir / haftada bir / 2 haftada bir

**Kurallar**
- Herkes kural önerebilir; **çoğunluk kabul ederse** (6 kişide 4) kural geçerli olur, çoğunluk reddederse arşive düşer
- Kim ne oy verdi görünür
- Kuralları WhatsApp'ta paylaş veya **yazdırıp kapıya as** (nöbet sırasıyla birlikte)

**Geçmiş**: Kim ne zaman temizledi, kim takas etti, hangi kural geçti… hepsi kayıtlı.

**Ayarlar**: İsimleri düzenle, kişi ekle/çıkar, sırayı değiştir, davet linki, ana ekrana ekleme.

Şifre yok: herkes ilk açışta "Sen kimsin?" ekranından ismini seçer.

## Kurulum (yaklaşık 15 dakika, ücretsiz)

### 1) Firebase projesi
1. <https://console.firebase.google.com> → **Create a project / Proje oluştur** (Google Analytics'i kapatabilirsin).
2. Sol menü **Build → Firestore Database → Create database**.
   Konum olarak Avrupa'da bir yer seç (ör. `eur3`), **production mode** ile başlat.
3. Firestore'da **Rules** sekmesine geç, bu repodaki [`firestore.rules`](firestore.rules) dosyasının içeriğini yapıştır → **Publish**.
4. ⚙️ **Project settings → General → Your apps** → Web simgesi (`</>`) → bir takma ad yaz (ör. `odamiz`) → **Register app**.
   Ekranda çıkan `firebaseConfig = { ... }` nesnesini kopyala.

Ücretsiz **Spark** planı 6 kişilik bir oda için fazlasıyla yeterli; kredi kartı gerekmez.

### 2) `config.js` dosyasını doldur
`config.js` içindeki `firebase: null,` satırını kopyaladığın bilgilerle değiştir:

```js
window.ODAMIZ_CONFIG = {
  firebase: {
    apiKey: "AIza...",
    authDomain: "odamiz-12345.firebaseapp.com",
    projectId: "odamiz-12345",
    storageBucket: "odamiz-12345.firebasestorage.app",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abcdef123456"
  },
  defaultRoomName: "",
  defaultNames: [],
};
```

> Firebase web ayarlarının (apiKey dahil) herkese açık olması normaldir; güvenliği `firestore.rules` ve oda kodu sağlar.

### 3) Yayınla (birini seç)

**A) GitHub Pages (önerilen, açık kaynak)**
1. GitHub'da yeni bir **public** repo aç (ör. `odamiz`).
2. **Add file → Upload files** ile bu klasördeki tüm dosyaları yükle → **Commit**.
3. **Settings → Pages → Build and deployment → Deploy from a branch** → `main` ve `/ (root)` → **Save**.
4. 1‑2 dakika sonra uygulama şurada: `https://KULLANICI-ADIN.github.io/odamiz/`

**B) Firebase Hosting**
```bash
npm install -g firebase-tools
firebase login
firebase use --add          # projeni seç
firebase deploy             # hem siteyi hem firestore.rules'u yükler
```

**C) Netlify / Vercel**: Klasörü olduğu gibi yükle; derleme adımı yok, düz statik site.

### 4) Odayı kur ve arkadaşlarını davet et
1. Siteyi aç → **Yeni oda kur** → oda adı, isimler (her satıra bir kişi, nöbet sırasıyla), nöbet sıklığı.
2. "Sen kimsin?" ekranında kendini seç.
3. Çıkan **davet linkini** oda WhatsApp grubuna at. Link `...?oda=ABCD-EFGH-JKLM` şeklindedir.
4. Herkes linke dokunur, ismini seçer ve **ana ekrana ekler**:
   - **iPhone:** Safari'de Paylaş ⬆️ → *Ana Ekrana Ekle*
   - **Android:** Chrome menüsü ⋮ → *Ana ekrana ekle* / *Uygulamayı yükle*
   - **Bilgisayar:** Chrome/Edge adres çubuğundaki yükle simgesi

> iPhone'da ana ekrandan açılan uygulama Safari'den ayrı hafıza kullanır. İlk açılışta oda ekranı gelmezse **Odaya katıl** kutusuna davet linkini veya kodunu yapıştırman yeterli.

## Önce denemek istersen

`config.js`'yi boş bırak, klasörde yerel bir sunucu çalıştır:

```bash
python3 -m http.server 8000
# http://localhost:8000 adresini aç
```

Firebase olmadan uygulama **deneme modunda** açılır: her şey çalışır ama veriler sadece o tarayıcıda kalır.

## Güvenlik notları
- Her oda Firestore'da tek bir belgedir: `rooms/{ODA-KODU}`. 12 karakterlik rastgele kod tahmin edilemez; kurallar odaların listelenmesini ve silinmesini engeller.
- **Linki bilen herkes odaya yazabilir.** Linki sadece oda arkadaşlarınla paylaş.
- İsim seçimi güvene dayalıdır (şifre yok). Her işlem kimin yaptığıyla birlikte geçmişe yazılır.
- İstersen Google Cloud Console'da API anahtarını kendi alan adınla (HTTP referrer) sınırlayabilir, Firebase App Check ekleyebilirsin.

## Nasıl çalışıyor? (geliştiriciler için)
- Derleme adımı olmayan tek sayfa: `index.html` (HTML + CSS + JS), `config.js`, `sw.js` (çevrimdışı açılış), `manifest.webmanifest`.
- Firebase JS SDK (v13.5.1) CDN'den modül olarak, sadece Firebase ayarlıysa yüklenir.
- Tüm oda durumu tek belgede; her değişiklik **transaction** ile yapılır, aynı anda basan iki kişi birbirinin işini ezmez. `onSnapshot` ile herkes canlı güncellenir.
- Deneme modunda aynı mantık `localStorage` üzerinde çalışır.

```
index.html             uygulamanın tamamı
config.js              Firebase bilgileri ve varsayılanlar
sw.js                  service worker (önbellek)
manifest.webmanifest   ana ekrana ekleme bilgileri
icon*.png, icon.svg    uygulama ikonları
firestore.rules        Firestore güvenlik kuralları
firebase.json          (isteğe bağlı) Firebase Hosting ayarı
```

## Geliştirme fikirleri
- Telefon bildirimi (Firebase Cloud Messaging + Cloud Functions; Blaze planı gerekir)
- İkinci nöbet listesi (çöp, ortak alan, banyo)
- Ortak masraf / alışveriş listesi

## Lisans
MIT. Dilediğin gibi kullan, değiştir, paylaş.
