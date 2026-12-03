<div align="center">

<img src="app/assets/images/logo-island.png" width="120" alt="Eco Island logosu: üzerinde kulübe ve ağaçlar olan küçük bir ada" />

# Eco Island

**Atmadan önce bir bak.**

Atacağın eşyanın fotoğrafını çek. Yapay zekâ onu tanısın, karbon bedelini göstersin,<br />
ona yeni bir hayat vermen için fikir üretsin. Her iyi seçim, kendi 3D adanı büyütsün.

[▶ Tanıtım videosu](#tanıtım-videosu) · [Nasıl çalışır](#nasıl-çalışır) · [Ödül nasıl hesaplanır](#ödül-nasıl-hesaplanır) · [Çalıştır](#çalıştırma)

<sub>EkoZeka 2026 hackathon projesi · Expo · Gemini · three.js · DEFRA 2025</sub>

</div>

<br />

![Eco Island: Atmadan önce bir bak. Ortada 3D adanın göründüğü telefon, yanlarda gece lambası fikri ve etki panosu](docs/marketing/hero.png)

## Tanıtım videosu

<a href="https://github.com/ugurturkcan/EcoIsland/raw/main/video/out/ecoisland-promo.mp4"><img src="docs/marketing/tanitim.gif" width="100%" alt="28 saniyelik tanıtım: ada, kamera, nesne kartı, yeni hayat fikri ve etki panosu ekranları" /></a>

<sub>Önizleme sessiz bir GIF. Yüksek çözünürlüklü videoyu (1080p, MP4) indirmek için görsele tıkla.</sub>

## Sorun

Her gün bir şişe, bir kavanoz, bir tişört atıyoruz. Bunların bir doğa bedeli var ama bu bedel **görünmüyor**. Görünmeyen bedel de davranışı değiştirmiyor. Üstelik "bununla başka ne yapabilirim?" sorusunun cevabını çoğumuz bilmiyoruz.

## Çözüm

Eco Island, çöpe gidecek eşyayla atılmadan önceki o birkaç saniyeyi bir oyuna çeviriyor. Fotoğrafı çekiyorsun ve üç şey görüyorsun: eşyanın **bedeli**, ona verebileceğin **yeni hayat** ve seçiminin **gerçek etkisi**.

<table>
  <tr>
    <td width="33%"><img src="docs/marketing/gor.png" alt="01 Gör: nesne kartında 85 g CO₂e, 5,2 L su ve 450 yıl" /></td>
    <td width="33%"><img src="docs/marketing/donustur.png" alt="02 Dönüştür: şişeden gece lambası fikri ve adımları" /></td>
    <td width="33%"><img src="docs/marketing/buyut.png" alt="03 Büyüt: kaçınılan karbon ve su panosu" /></td>
  </tr>
  <tr>
    <td valign="top"><b>01 · Gör.</b> Yapay zekâ eşyayı, malzemesini ve ağırlığını fotoğraftan tanır. Üretim karbonu, su ve doğada kalma süresi kaynaklı tablolardan gelir.</td>
    <td valign="top"><b>02 · Dönüştür.</b> Eşyana özel üç fikir ve adım adım rehber. Çöp olacak şişe, masanda bir gece lambası olur.</td>
    <td valign="top"><b>03 · Büyüt.</b> Kaçınılan her gram CO₂e adanı büyütür. Her 5 kg'da sponsor fonuyla adına gerçek bir fidan dikilir.</td>
  </tr>
</table>

## Adan seninle büyür

Beş seviye var: çorak, çöplü bir adadan başlayıp kulübesi, rüzgâr türbini ve meyve bahçesi olan yemyeşil bir dünyaya ulaşıyorsun. Ada uygulamada gerçek 3D: parmağınla etrafında dönüyor, iki parmakla yakınlaşıyorsun. Ağaçlar rüzgârda sallanıyor, deniz dalgalanıyor.

![Beş ada seviyesi: Çaylak Ayrıştırıcı, Bilinçli Toplayıcı, Dönüştürücü, Atık Kıran, Sıfır Atık Ustası](docs/marketing/seviyeler.png)

## Nasıl çalışır

```
📸 Fotoğraf → 🧾 Nesne kartı (karbon · su · doğada kalma süresi) → 🔀 Kader seçimi
   ├─ ✨ Yeni hayat ver  → yapay zekâdan 3 fikir + adımlar → "Yaptım, adama ekle"
   ├─ ♻️ Geri dönüştür   → doğru kutu + hazırlık → "Kutuya attım"
   └─ 🗑️ Çöpe at         → yargı yok, sadece sonuç
→ 🎬 "Ya çöpe atsaydın?" karşılaştırması → 🏝️ ada büyür → 🌳 eşikte gerçek fidan
```

Uygulamanın sekmeleri: **Ada** (tam ekran 3D dünya) · **Etki** (kaçınılan karbon ve su, geçmiş) · **Ekle** (kamera) · **Profil**.

## Ödül nasıl hesaplanır

**Sayıları yapay zekâ uydurmuyor.** Model yalnızca malzemeyi ve ağırlığı tahmin ediyor. Karbon, UK DESNZ/DEFRA 2025 dönüşüm faktörleriyle (IPCC AR5 GWP100) hesaplanıyor. Su için Water Footprint Network ve EPA değerleri kullanılıyor; kaynağı olmayan değerler uygulamada "tahmini" diye işaretli. Hesabın tamamı [`server/src/carbon.ts`](server/src/carbon.ts) içinde.

Kullanıcının kazandığı puan, seçtiği yolun **çöpe atmaya göre gerçekten önlediği** emisyon. Örnek olarak üretimi 100 g CO₂e olan bir PET şişeyi (≈ 26 g) ele alalım:

| Seçim | Gerçek hayatta ne oluyor | Ödül |
|---|---|---|
| 🗑️ Çöpe at | Yerine gelecek her şişe yeni hammaddeden üretiliyor. | **0 g** |
| ♻️ Geri dönüştür | Sonraki şişe geri dönüştürülmüş PET'ten üretiliyor: 100 g yerine 57 g. | **≈ 43 g** |
| ✨ Yeni hayat ver | Eşya kullanımda kalıyor ve yeni bir ürünün yerine geçiyor. | **≈ 100 g** |

"Yeni hayat ver" hesabı, kullanıcının yeni bir eşya almaktan vazgeçtiğini varsayıyor. Bu iyimser bir varsayım ve hesabı bunu bilerek kullanıyoruz.

## Yapay zekâ nerede?

| Görev | Model | Uç nokta |
|---|---|---|
| Eşyayı, malzemeyi ve ağırlığı tanıma; ekran fotoğrafı hilesini yakalama | Gemini Flash (görü, JSON şeması) | `POST /identify` |
| Eşyaya özel 3 dönüşüm fikri ve adımları | Gemini Flash | `POST /ideas` |
| Kullanıcının kendi fotoğrafını dönüşmüş ürün olarak düzenleme | Gemini Flash Image | `POST /visualize` |
| Bitmiş ürünü ya da kutuyu doğrulama (uygulamada şu an kapalı) | Gemini Flash (görü) | `POST /verify` |
| Kişisel koç mesajı | Gemini Flash | `POST /coach` |

## Yapı

```
server/   Hono + @google/genai API (Node, TypeScript)
app/      Expo SDK 58 + expo-router mobil uygulama
  src/island/   three.js 3D ada (WebView içinde)
video/    Remotion: tanıtım videosu ve README posterleri
docs/     Plan, jüri özeti, pazarlama görselleri
```

## Çalıştırma

### 1. Backend

```bash
cd server
npm install
cp .env.example .env   # GEMINI_API_KEY'i yaz (https://aistudio.google.com/apikey, ücretsiz)
npm run dev            # http://0.0.0.0:8787
```

Kontrol için `curl http://localhost:8787/health` çalıştır; çıktıda `hasKey: true` görmelisin.

### 2. Mobil uygulama

```bash
cd app
npm install
cp .env.example .env   # EXPO_PUBLIC_API_URL = bilgisayarının yerel IP'si, ör. http://192.168.1.42:8787
npx expo start
```

Telefonda **Expo Go** ile QR kodu okut. Telefon ve bilgisayar aynı Wi-Fi ağında olmalı; ya da backend'i bir sunucuya yükleyip o adresi yaz. 3D ada three.js'i cdnjs'ten yüklediği için telefonun internete erişmesi gerekir.

### 3. Tanıtım videosu ve posterler

```bash
cd video
npm install
npm run render    # out/ecoisland-promo.mp4
npm run posters   # ../docs/marketing/*.png
```

### Testler

```bash
cd server && npm run test:carbon && npm run typecheck
cd app && npx tsc --noEmit && npx expo lint
```

## Notlar

- Fotoğraf sadece canlı kameradan alınır, galeri kullanılmaz. Aynı fotoğrafı tekrar göndermek ve ekran fotoğrafı çekmek puan kazandırmaz.
- Bağış ortaklığı (hedef: TEMA Vakfı) henüz yok; uygulamada "demo modu" olarak gösteriliyor.
- Görsel üretimin ücretsiz kotası değişebilir. Kota dolarsa uygulama fikirleri ve adımları göstermeye devam eder; önizleme için "tekrar dene" butonu çıkar.

## Lisanslar

three.js (MIT), Expo ve React Native (MIT), Remotion (şirketler için lisans koşulları geçerli). Ada seviye görselleri, logo ve tasarım prototipi ekip tarafından üretildi.
