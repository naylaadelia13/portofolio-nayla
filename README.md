# Personal Portfolio — Nayla Adelia Putrie

Website portofolio pribadi dengan konsep **Soft Minimalist**, palet warna **Cream & Pink** yang lembut, responsif, dan interaktif.
Dibangun dengan **HTML5, CSS3, JavaScript murni**, serta **Supabase** untuk menyimpan pesan dari formulir kontak.

---

## 1. Struktur Folder

```
PORTOFOLIO_NAYLA/
├── index.html                  # Seluruh halaman & section
├── css/
│   ├── variables.css           # Design token (warna, font, radius, shadow)
│   ├── style.css               # Seluruh styling komponen
│   └── responsive.css          # Media query (desktop → mobile)
├── js/
│   ├── config.js               # ★ PUSAT KONTEN — edit data di sini
│   ├── supabase-client.js      # Inisialisasi & fungsi simpan pesan Supabase
│   ├── main.js                 # Render konten + semua interaksi UI
│   └── contact.js              # Validasi formulir + pengiriman pesan
├── assets/
│   └── images/                 # Simpan foto Anda sendiri di sini
├── supabase/
│   └── schema.sql              # SQL pembuatan tabel `messages`
└── README.md
```

---

## 2. Cara Menjalankan Secara Lokal

Website ini statis, jadi bisa dibuka langsung. Namun karena memakai modul JavaScript terpisah dan Supabase, **disarankan memakai local server**.

### Opsi A — XAMPP (Windows)
1. Salin folder `PORTOFOLIO_NAYLA` ke `C:\xampp\htdocs\`.
2. Jalankan **Apache** dari XAMPP Control Panel.
3. Buka browser: `http://localhost/PORTOFOLIO_NAYLA/`

### Opsi B — VS Code + Live Server
1. Buka folder ini di VS Code.
2. Install ekstensi **Live Server**.
3. Klik kanan `index.html` → **Open with Live Server**.

### Opsi C — Node.js (http-server)
```bash
npx http-server . -p 8080
```
Lalu buka `http://localhost:8080`.

### Opsi D — Python
```bash
python -m http.server 8080
```
Lalu buka `http://localhost:8080`.

> Membuka `index.html` dengan klik dua kali (protokol `file://`) umumnya tetap jalan, tetapi disarankan memakai local server agar tidak ada kendala pada permintaan jaringan.

---

## 3. Mengganti Konten (Tanpa Menyentuh HTML/CSS)

Semua teks dan data ada di **`js/config.js`**. Cukup ubah nilai di dalam objek `SITE`:

| Bagian di `config.js` | Yang diatur |
|---|---|
| `profile` | Nama, sapaan, profesi, deskripsi, foto profil, badge hero |
| `socials` | Instagram, GitHub, LinkedIn, TikTok, Email |
| `about` | Foto, biodata, pendidikan, pengalaman, minat & tujuan karier |
| `projects` | Daftar proyek + kategori, teknologi, link demo & source code |
| `skillGroups` | Kelompok skill, ikon, dan nilai progress bar |
| `certificates` | Daftar sertifikat + pratinjau gambar dan berkas asli (PDF/gambar) |
| `contact` | Email, telepon, lokasi, catatan formulir |
| `footer` | Tagline footer |
| `supabase` | URL & anon key project Supabase |

### Mengganti Gambar
Nilai gambar bisa diisi **3 cara**:

```js
// 1. URL penuh
photo: "https://situs.com/foto.jpg"

// 2. File lokal (letakkan di assets/images/)
photo: "assets/images/foto-profil.jpg"

// 3. Teks prompt (gambar dibuat otomatis)
photo: { prompt: "portrait of a girl, cream and pink aesthetic", size: "portrait_4_3" }
```

Ukuran yang tersedia: `square_hd`, `square`, `portrait_4_3`, `portrait_16_9`, `landscape_4_3`, `landscape_16_9`.

> **Catatan:** seluruh foto dan daftar proyek saat ini adalah **data contoh** agar website langsung terlihat hidup.
> Ganti dengan data asli Anda. Foto profil & About memakai berkas `assets/images/profil.jpeg`.
> Sertifikat memakai pratinjau di `assets/images/certificates/` dengan berkas asli (PDF/gambar) di `assets/images/`.

---

## 4. Menghubungkan Supabase (Formulir Kontak)

Agar tombol **Send Message** benar-benar menyimpan pesan ke database:

1. Buat akun & project baru di [supabase.com](https://supabase.com).
2. Buka **SQL Editor** → **New query**, tempel isi `supabase/schema.sql`, lalu klik **Run**.
   Ini akan membuat tabel `messages` beserta kebijakan keamanan (RLS) agar pengunjung hanya bisa **menambah** pesan.
3. Buka **Project Settings → API**, salin:
   - **Project URL**
   - **anon public key**
4. Tempelkan ke `js/config.js`:

```js
supabase: {
  url: "https://xxxxxxxxxxxx.supabase.co",
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  table: "messages"
}
```

5. Muat ulang halaman, lalu coba kirim satu pesan.
6. Lihat pesan masuk di Supabase → **Table Editor** → `messages`.

**Jika Supabase belum dikonfigurasi**, formulir tetap berfungsi:
validasi berjalan, muncul notifikasi kegagalan, dan ditampilkan tautan alternatif untuk mengirim pesan melalui email.

> Jangan pernah menaruh `service_role key` di kode frontend. Hanya `anon key` yang aman dipublikasikan.

---

## 5. Fitur Interaktif yang Sudah Berjalan

- Sticky navbar dengan efek blur saat di-scroll
- Smooth scrolling + *scroll padding* mengikuti tinggi navbar
- Active section indicator (IntersectionObserver)
- Responsive mobile menu (drawer + overlay)
- Preloader ringan
- Scroll reveal & fade-in animation untuk setiap section
- Hover effect pada card, tombol, dan foto
- Filter kategori pada Projects
- Progress bar skill beranimasi saat section terlihat
- Galeri sertifikat dengan pratinjau lightbox (klik gambar / tombol View Certificate)
- Navigasi lightbox: tombol sebelumnya/berikutnya, tombol Esc & panah kiri/kanan
- Validasi formulir real-time + notifikasi toast sukses/gagal
- Tombol Back to Top
- Layout responsif dari 320px hingga layar besar, tanpa horizontal overflow

---

## 6. Teknologi

| Kebutuhan | Digunakan |
|---|---|
| Struktur | HTML5 semantik |
| Styling | CSS3 murni (custom properties, grid, flex, columns) |
| Interaksi | JavaScript vanilla (ES6) |
| Ikon | Font Awesome 6 (CDN) |
| Font | Playfair Display (heading), Poppins (body) — Google Fonts |
| Database | Supabase (PostgreSQL) |

---

## 7. Tips Kustomisasi Cepat

- **Ganti warna** → cukup ubah nilai di `css/variables.css`.
- **Ganti logo** → ubah `brandMark` (1 huruf) dan `brandText` di `js/config.js`.
- **Tambah proyek/skill/foto** → salin satu objek pada array terkait di `js/config.js`, seluruh tampilan akan menyesuaikan otomatis (termasuk tombol filter).
- **Menyembunyikan section** → hapus `<section id="...">` di `index.html` sekaligus tautannya di `<nav class="nav-links">`.
