# Website KosCycle

Website statis (HTML, CSS, JavaScript biasa), tanpa instalasi apa pun. Bisa langsung di-deploy ke Vercel.

## Isi folder

| File | Fungsi |
|---|---|
| `index.html` | Isi halaman (teks, urutan bagian) |
| `css/style.css` | Tampilan: warna, ukuran, tata letak |
| `js/main.js` | Nomor WA, link formulir, daftar barang katalog, kalkulator |
| `assets/` | Logo, favicon, gambar barang |

## Yang WAJIB diganti sebelum online

Buka `js/main.js`, lalu ganti bagian paling atas:

```js
const PENGATURAN = {
  nomorWA: "62XXXXXXXXXXX",                        // contoh: "6281234567890"
  linkFormulir: "https://forms.gle/GANTI-LINK-FORM",
  instagram: "koscycle.its",
};
```

Semua tombol WhatsApp, formulir, dan Instagram otomatis ikut berubah.

## Menambah atau mengubah barang di katalog

Masih di `js/main.js`, bagian `KATALOG`. Salin satu baris lalu ubah isinya:

```js
{ kode: "KC-27-009", nama: "Kursi lipat", harga: 30000, kategori: "Perabot",
  kondisi: "Baik", area: "Keputih", gambar: "meja", warna: "t-sky", status: "tersedia" },
```

- `kategori`: Perabot, Elektronik, Dapur, atau Kamar
- `status`: `"tersedia"` atau `"terjual"`
- `gambar`: nama file di `assets/produk/` (tanpa `.svg`)
- `warna` latar gambar: `t-mint`, `t-sky`, `t-sun`, `t-peach`

## Cara deploy ke Vercel (tanpa coding)

1. **Buat repository GitHub.** Masuk ke github.com, klik **New repository**, beri nama `koscycle`, lalu klik **Create repository**.
2. **Upload file.** Di halaman repository, klik **uploading an existing file**. Seret **isi** folder ini (`index.html`, `README.md`, folder `css`, `js`, `assets`) ke kotak upload, lalu klik **Commit changes**.
3. **Sambungkan ke Vercel.** Masuk ke vercel.com dengan akun GitHub. Klik **Add New… → Project**, pilih repository `koscycle`, lalu klik **Import**.
4. **Deploy.** Framework Preset biarkan **Other** dan jangan ubah pengaturan lain. Klik **Deploy**.
5. Setelah selesai kamu dapat link seperti `koscycle.vercel.app`. Namanya bisa diganti di **Settings → Domains**.

**Update website:** edit file langsung di GitHub (ikon pensil), lalu **Commit changes**. Vercel otomatis memperbarui website dalam 1–2 menit.

### Alternatif (kalau ada Node.js di laptop)

```bash
cd koscycle-web
npx vercel        # ikuti pertanyaannya, lalu
npx vercel --prod
```
