# REVAHA ÖZTEKİN: hizmet ve portfolyo sitesi

Türkçe ve İngilizce, 38 sayfalık statik üretilen site. Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Lucide.

## Çalıştırma

Node.js 22 veya üzeri gerekir.

```powershell
npm install
```
```powershell
npm run dev
```

Site `http://localhost:3000` adresinde açılır. Yayın sürümü için:

```powershell
npm run build
```
```powershell
npm start
```

## Yayın

Site [revahaztkn.github.io](https://revahaztkn.github.io) adresinde, GitHub Pages üzerinde çalışır. `main` dalına gönderilen her değişiklik `.github/workflows/yayinla.yml` ile kendiliğinden yayınlanır. Build çıktısı `out` klasöründeki düz dosyalardır, sunucu gerekmez.

Adres değişirse iş akışındaki `NEXT_PUBLIC_SITE_URL` değerini güncelleyin.

### Teklif formu

Form, yazılanları ziyaretçinin kendi e-posta uygulamasında hazır bir mesaj olarak açar. Uygulama açılmazsa mesaj kopyalanabilir.

## İçerik nerede

| Dosya | İçerik |
|---|---|
| `src/content/services.ts` | Altı hizmet |
| `src/content/projects.ts` | Sekiz proje, öne çıkanlar |
| `src/content/profile.ts` | Deneyim, eğitim, beceriler |
| `src/content/ui.ts` | Arayüz ve ana sayfa metinleri, sayfa başlıkları |
| `src/lib/site.ts` | E-posta, sosyal bağlantılar |
| `src/lib/routes.ts` | İki dildeki adresler |
| `src/content/tones.ts` | Hizmet ve proje renkleri |
| `public/covers` | Kapak görselleri. `beauty.png`, `service-ai.webp` gibi adla atılır, yeniden build alınır; dosya yoksa çizim görünür. |
| `src/components/visuals/scenes.tsx` | Projelerin temsili görselleri |

Her metin `tr` ve `en` olarak yan yana durur; birini eksik bırakırsanız build hata verir.
