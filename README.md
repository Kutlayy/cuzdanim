# 💰 Cüzdanım: Harcama Takip Uygulaması

Harcamalarını kategorilere ayırıp aylık bütçeni takip edebildiğin, tarayıcıda çalışan bir web uygulaması. Veriler **LocalStorage**'da saklanır, yani sayfayı yenilesen de kaybolmaz ve sunucu gerekmez.

🔗 **Canlı demo:** https://cuzdanim-iota.vercel.app
📦 **Kaynak kod:** https://github.com/Kutlayy/cuzdanim
👤 **Hazırlayan:** Kutlay Kavkas

![Cüzdanım ekran görüntüsü](docs/ekran-goruntusu.png)

## Özellikler
- ➕ Harcama **ekleme, düzenleme ve silme** (açıklama, tutar, tarih, kategori)
- 🏷️ 8 kategori, her biri **renkli rozetle** gösteriliyor
- 📊 **Özet kartları:** ayın toplam harcaması ve harcama sayısı
- 🎯 **Aylık bütçe:** ilerleme çubuğu %80'i geçince sarıya, bütçe aşılınca kırmızıya döner
- 📈 **Kategori dağılımı** grafiği (tutar ve yüzde)
- 📅 **Ay seçici** ile geçmiş ayları görüntüleme
- 🔎 Kategori filtresi ve **arama**
- ⬇️ Ayın harcamalarını Excel'de açılabilir **CSV** olarak indirme
- 📱 Mobil uyumlu (responsive) tasarım

## Kullanılan Teknolojiler
| Teknoloji | Kullanım amacı |
|---|---|
| **React 19** | Bileşen tabanlı arayüz |
| **Vite** | Geliştirme sunucusu ve derleme |
| **Tailwind CSS v4** | Stil (`@tailwindcss/vite` eklentisi) |
| **LocalStorage** | Verilerin tarayıcıda kalıcı saklanması (`useLocalStorage` hook'u) |
| **Intl API** | Türk lirası ve tarih biçimlendirme (`tr-TR`) |
| **Vercel** | Canlıya alma (GitHub entegrasyonu ile otomatik deploy) |

## Kurulum
Bilgisayarında [Node.js](https://nodejs.org) (18 veya üstü) kurulu olmalı.

```bash
git clone https://github.com/Kutlayy/cuzdanim.git
cd cuzdanim
npm install
npm run dev        # http://localhost:5173 adresinde açılır
```

Üretim derlemesi için `npm run build` komutunu kullan; çıktı `dist/` klasörüne yazılır.

## Proje Yapısı
```
src/
├── App.jsx                  # Ana sayfa: durum yönetimi, ay/filtre/arama mantığı
├── components/
│   ├── ExpenseForm.jsx      # Ekleme / düzenleme formu + doğrulama
│   ├── ExpenseList.jsx      # Liste, kategori filtreleri, arama
│   ├── SummaryCards.jsx     # Toplam ve bütçe ilerleme kartları
│   └── CategoryChart.jsx    # Kategori dağılımı çubukları
├── hooks/useLocalStorage.js # useState + LocalStorage senkronizasyonu
└── utils/format.js          # Kategoriler, TL/tarih biçimleme, CSV dışa aktarma
```

## Canlıya Alma (Vercel)
1. Proje GitHub'a yüklendi.
2. [vercel.com/new](https://vercel.com/new) üzerinden GitHub deposu içe aktarıldı. Vercel projeyi **Vite** olarak otomatik tanıdı (build: `npm run build`, çıktı: `dist`).
3. Her `main` commit'inde site otomatik olarak yeniden yayınlanıyor.

## 🤖 Yapay Zekanın Kullanımı
Geliştirme sürecinde yapay zeka asistanı olarak **Claude** kullanıldı. Kullanıldığı aşamalar:

| Aşama | Yapay zekadan ne istendi? | Sonuç ve kendi değerlendirmem |
|---|---|---|
| **Planlama** | Uygulama fikri, ekranlar ve veri modeli. Bir harcamanın hangi alanları olmalı? | Veri modeli `{ id, title, amount, category, date }` olarak belirlendi. Tek ekran; form, liste, özet ve grafik bileşenlerine ayrıldı. |
| **Bileşen üretimi** | “React ve Tailwind ile harcama ekleme formu ve altında harcama listesi tasarla. Kategorilere renkli rozetler ver, üstte toplam tutarı gösteren bir özet kartı olsun.” | Bileşenler üretildi; renkleri ve yerleşimi kendi tercihime göre düzenledim. |
| **LocalStorage** | Verileri kalıcı tutan, tekrar kullanılabilir bir hook | `useLocalStorage` hook'u yazıldı. Gizli sekmede depolama hatası verirse uygulamanın çökmemesi için `try/catch` eklendi. |
| **Hata ayıklama** | Linter uyarısı: *“Calling setState synchronously within an effect”* | Yapay zeka, düzenleme formunu `useEffect` ile doldurmak yerine `key` prop'u ile yeniden oluşturmayı önerdi. Uyarı giderildi, kod sadeleşti. |
| **Kod açıklama** | `reduce` ile kategori toplamlarının nasıl hesaplandığı | Açıklamayı okuyup kodun içine Türkçe yorumlar ekledim. |
| **Dokümantasyon** | README taslağı | Taslağı kendi proje bilgilerimle güncelledim. |

**Doğrulama:** Üretilen her kodu çalıştırıp tarayıcıda denedim. Ekleme, düzenleme, silme, sayfa yenilendikten sonra verilerin durması, bütçe aşımı uyarısı ve CSV indirme tek tek test edildi. Proje `oxlint` kontrolünden uyarısız geçiyor.

## Geliştirme Fikirleri
- Gelir kaydı ve aylık net bakiye
- Aylar arası karşılaştırma grafiği
- Karanlık mod
- Tekrarlayan (abonelik) harcamalar
