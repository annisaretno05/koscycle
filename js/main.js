/* =========================================================
   KosCycle · script halaman
   ---------------------------------------------------------
   YANG PERLU DIGANTI TIM: hanya bagian PENGATURAN dan KATALOG
   ========================================================= */

/* ---------- PENGATURAN ---------- */
const PENGATURAN = {
  // Nomor WA admin, format 62 tanpa + dan tanpa 0 di depan. Contoh: "6281234567890"
  nomorWA: "62XXXXXXXXXXX",
  // Link Google Form untuk titip barang
  linkFormulir: "https://forms.gle/GANTI-LINK-FORM",
  // Username Instagram tanpa @
  instagram: "koscycle.its",
};

/* ---------- KATALOG ----------
   Tambah/ubah barang di sini. Gambar ada di folder assets/produk.
   kategori: Perabot | Elektronik | Dapur | Kamar
   status: "tersedia" atau "terjual"                                  */
const KATALOG = [
  { kode: "KC-27-001", nama: "Kasur busa 90×200",        harga: 120000, kategori: "Kamar",      kondisi: "Baik",        area: "Keputih",       gambar: "kasur",     warna: "t-mint",  status: "tersedia" },
  { kode: "KC-27-002", nama: "Lemari plastik 3 susun",   harga: 75000,  kategori: "Perabot",    kondisi: "Baik",        area: "Gebang",        gambar: "lemari",    warna: "t-sky",   status: "tersedia" },
  { kode: "KC-27-003", nama: "Kipas angin berdiri",      harga: 85000,  kategori: "Elektronik", kondisi: "Sangat baik", area: "Mulyosari",     gambar: "kipas",     warna: "t-sun",   status: "terjual"  },
  { kode: "KC-27-004", nama: "Rice cooker 1 L",          harga: 60000,  kategori: "Dapur",      kondisi: "Baik",        area: "Keputih",       gambar: "rice",      warna: "t-peach", status: "tersedia" },
  { kode: "KC-27-005", nama: "Meja lipat lesehan",       harga: 40000,  kategori: "Perabot",    kondisi: "Cukup",       area: "Kejawan Putih", gambar: "meja",      warna: "t-sky",   status: "tersedia" },
  { kode: "KC-27-006", nama: "Rak serbaguna 3 tingkat",  harga: 35000,  kategori: "Perabot",    kondisi: "Baik",        area: "Gebang",        gambar: "rak",       warna: "t-mint",  status: "terjual"  },
  { kode: "KC-27-007", nama: "Dispenser galon",          harga: 70000,  kategori: "Dapur",      kondisi: "Baik",        area: "Mulyosari",     gambar: "dispenser", warna: "t-peach", status: "tersedia" },
  { kode: "KC-27-008", nama: "Setrika listrik",          harga: 45000,  kategori: "Elektronik", kondisi: "Sangat baik", area: "Keputih",       gambar: "setrika",   warna: "t-sun",   status: "tersedia" },
];

/* ---------- TARIF (sesuai proposal) ---------- */
const TARIF = { komisi: 0.15, komisiMin: 10000, jemput: 15000, simpanPerMinggu: 5000, hargaMaks: 150000, mingguMaks: 4 };

/* =========================================================
   Di bawah ini tidak perlu diubah
   ========================================================= */
const rupiah = (n) => "Rp" + Math.round(n).toLocaleString("id-ID");
const linkWA = (pesan) => `https://wa.me/${PENGATURAN.nomorWA}?text=${encodeURIComponent(pesan)}`;

/* Tautan kontak */
document.querySelectorAll("[data-link]").forEach((a) => {
  const jenis = a.dataset.link;
  if (jenis === "wa") a.href = linkWA("Halo KosCycle, saya mau tanya soal titip jual barang.");
  if (jenis === "form") a.href = PENGATURAN.linkFormulir;
  if (jenis === "ig") a.href = `https://instagram.com/${PENGATURAN.instagram}`;
  a.target = "_blank";
  a.rel = "noopener";
});

/* Menu HP */
const menuBtn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
menuBtn.addEventListener("click", () => {
  const buka = menu.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", String(buka));
  menuBtn.setAttribute("aria-label", buka ? "Tutup menu" : "Buka menu");
});
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  menu.classList.remove("is-open");
  menuBtn.setAttribute("aria-expanded", "false");
}));

/* Katalog + filter */
const wadah = document.getElementById("products");
const hitung = document.getElementById("count");
const iconWA = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z"/></svg>';

function tampilkan(kategori) {
  const daftar = KATALOG.filter((b) => kategori === "Semua" || b.kategori === kategori);
  wadah.innerHTML = daftar.map((b) => {
    const laku = b.status === "terjual";
    const tombol = laku
      ? `<a class="btn btn--dark" aria-disabled="true">Sudah terjual</a>`
      : `<a class="btn btn--dark" href="${linkWA(`Halo KosCycle, saya tertarik dengan ${b.nama} (${b.kode}). Apakah masih ada?`)}" target="_blank" rel="noopener">${iconWA}<span>Tanya<span class="hide-sm"> via WhatsApp</span></span></a>`;
    return `
      <article class="product${laku ? " is-sold" : ""}">
        <div class="product__img ${b.warna}">
          <img src="assets/produk/${b.gambar}.svg" alt="">
          <span class="product__code">${b.kode}</span>
          <span class="badge ${laku ? "badge--sold" : "badge--ok"}">${laku ? "TERJUAL" : "TERSEDIA"}</span>
        </div>
        <div class="product__body">
          <h3>${b.nama}</h3>
          <p class="product__price">${rupiah(b.harga)}</p>
          <div class="tags"><span>${b.kondisi}</span><span>${b.area}</span></div>
          ${tombol}
        </div>
      </article>`;
  }).join("");
  hitung.textContent = `Menampilkan ${daftar.length} barang`;
}

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => {
      c.classList.remove("is-on");
      c.setAttribute("aria-pressed", "false");
    });
    chip.classList.add("is-on");
    chip.setAttribute("aria-pressed", "true");
    tampilkan(chip.dataset.cat);
  });
});
tampilkan("Semua");

/* Kalkulator */
const elHarga = document.getElementById("harga");
const elJemput = document.getElementById("jemput");
const elMgg = document.getElementById("mgg");
const btnMin = document.getElementById("mgg-min");
const btnPlus = document.getElementById("mgg-plus");
let minggu = 0;

function hitungUang() {
  const angka = parseInt(elHarga.value.replace(/\D/g, ""), 10) || 0;
  const komisi = angka > 0 ? Math.max(Math.round(angka * TARIF.komisi), TARIF.komisiMin) : 0;
  const jemput = elJemput.checked ? TARIF.jemput : 0;
  const simpan = minggu * TARIF.simpanPerMinggu;
  const terima = Math.max(angka - komisi - jemput - simpan, 0);

  document.getElementById("k-note").textContent = angka > 0 && komisi === TARIF.komisiMin ? "(minimal)" : "(15%)";
  document.getElementById("r-komisi").textContent = "− " + rupiah(komisi);
  document.getElementById("r-jemput").textContent = "− " + rupiah(jemput);
  document.getElementById("r-simpan").textContent = "− " + rupiah(simpan);
  document.getElementById("r-total").textContent = rupiah(terima);
  document.getElementById("warn").hidden = angka <= TARIF.hargaMaks;
  elMgg.textContent = minggu;
  btnMin.disabled = minggu === 0;
  btnPlus.disabled = minggu === TARIF.mingguMaks;
}

elHarga.addEventListener("input", () => {
  const angka = elHarga.value.replace(/\D/g, "");
  elHarga.value = angka ? Number(angka).toLocaleString("id-ID") : "";
  hitungUang();
});
elJemput.addEventListener("change", hitungUang);
btnMin.addEventListener("click", () => { minggu = Math.max(0, minggu - 1); hitungUang(); });
btnPlus.addEventListener("click", () => { minggu = Math.min(TARIF.mingguMaks, minggu + 1); hitungUang(); });
hitungUang();
