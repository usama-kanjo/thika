# Thika (ثقة)

[English](../README.md) · [العربية](README.ar.md) · [Türkçe](README.tr.md)

> **ثقة: اعرف المحل قبل ما تدخله** — Dükkâna girmeden önce bil.

Thika, Suriye'deki insanların QR kod okutarak dükkân, market ve restoranları puanladığı ve arama ile güvenilir yerleri bulduğu, Arapça, mobil öncelikli bir web uygulamasıdır (`lang="ar" dir="rtl"`).

## 🎯 Mevcut durum

Depo **fikir doğrulama** aşamasında:

- `index.html` + `server.js` küçük bir Arapça RTL anket sayfası sunar (tercih edilen puan gösterimi + fikir onayı).
- Tam ürün [`Docs/PRD-thika.md`](PRD-thika.md) içinde tanımlıdır ve henüz uygulanmadı.
- Hedef yığın: Next.js (RTL) + Express REST API + PostgreSQL.

## ⚡ Hızlı başlangıç

```bash
node server.js
# ardından http://localhost:3000 adresini açın
```

Oylar `server.js` yanındaki `votes.json` dosyasında tutulur (çalışma zamanı verisi, git'e eklenmez).

## 🧭 Nasıl çalışır (planlanan ürün)

1. Dükkândaki QR kodu okutup dükkân sayfasını açın.
2. Seviye seçin — سيئ (2), وسط (5), ممتاز (8), أسطوري (10) — hazır etiketler ve isteğe bağlı yorum ekleyin.
3. Yalnızca ilk puanlamada: isim + telefon → 6 haneli SMS kodu → uzun ömürlü oturum.
4. "Kötü" puan 24 saat özel kalır; sahibi yanıt verebilir, müşteri sorunun çözüldüğünü onaylarsa puan silinir, aksi halde yayınlanır.
5. Dükkânlar Bayesian ortalamasıyla sıralanır; böylece tek bir 10 puan listenin tepesine çıkamaz.

## 🗂️ Depo yapısı

| Yol | Rol |
|---|---|
| `index.html` | Arapça RTL doğrulama sayfası |
| `server.js` | Bağımlılıksız Node HTTP sunucusu: sayfa + `POST /vote` |
| `Docs/PRD-thika.md` | Ürün gereksinim belgesi |
| `memory-bank/` | Katkıcılar ve ajanlar için çalışma bağlamı |
| `LICENSE` | GNU AGPL v3 |

## 📚 Belgeler

- [`PRD-thika.md`](PRD-thika.md) — gereksinimler, puan modeli, 24 saat kuralı, kötüye kullanım önleme, veri modeli, API, görev sırası.
- [`memory-bank/`](../memory-bank/) — güncel bağlam ve yol haritası.
- [`AGENTS.md`](../AGENTS.md) — çalışma kuralları ve konvansiyonlar.

## 📄 Lisans

Thika **GNU Affero General Public License v3.0** altında lisanslanmıştır. Bkz. [`LICENSE`](../LICENSE).

AGPL-3.0 uyarınca, değiştirilmiş bir sürümü ağ sunucusunda çalıştıran herkes, o hizmetin kullanıcılarına kaynak kodunu da sunmak zorundadır.
