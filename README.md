# Kopiku — aplikasi pemesanan kopi (studi kasus)

Repo latihan fiktif untuk kasus BuktiKarya ETL-KASUS-002. Semua orang dan data di sini rekaan. Kunci di riwayat commit sengaja dibuat palsu untuk latihan pemindaian rahasia; bukan kebocoran.

> Kasus fiktif untuk latihan. Orang, usaha dan data di sini rekaan.

PT Rasa Digital membangun Kopiku untuk 12 kedai mitra. Tim: Pak Hendra (CTO), P1 (backend), P2 (frontend), dan
P3 (fullstack junior). Selama ini kode di-push langsung ke `main` dan di-deploy ke VPS lewat FTP. Belum ada tes otomatis.

Tugasmu ada di halaman kasus BuktiKarya "Startup Kopiku: tiga programmer, satu aplikasi". Repo ini titik awalnya.

## Menjalankan

```bash
npm install
cp .env.contoh .env     # isi nilainya sendiri, jangan di-commit
npm start               # buka http://localhost:3000
```

## Isi

| Berkas | Isi |
|---|---|
| `src/server.js` | Server Express: API menu, keranjang, kode promo |
| `src/keranjang.js` | Logika keranjang dan diskon |
| `src/data/` | Data menu dan kode promo contoh |
| `public/index.html` | Halaman menu dan keranjang |

## API

| Metode | Jalur | Isi |
|---|---|---|
| GET | `/api/menu` | Daftar menu |
| GET | `/api/keranjang/:id` | Ringkasan keranjang |
| POST | `/api/keranjang/:id/item` | `{ "idMenu": "latte", "jumlah": 1 }` |
| POST | `/api/keranjang/:id/promo` | `{ "kode": "HEMAT10" }` |

Belum ada tes dan belum ada alur deploy. Itu bagian dari pekerjaanmu.
