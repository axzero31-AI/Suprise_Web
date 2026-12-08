# Terima Kasih, Uun

Halaman ucapan terima kasih interaktif yang dibuat dengan React, Vite, Tailwind CSS v4, GSAP, dan Lucide React. Gaya scrapbook romantis bernuansa pink dan krem ini dirancang agar nyaman dibuka dari laptop maupun ponsel.

## Isi proyek

- Amplop 3D dengan segel hati dan animasi GSAP sebagai pembuka pesan.
- Tombol **Bagikan QR** menampilkan siluet kode QR berbentuk hati dan tautan halaman untuk dibagikan; QR utuh di tengah membantu pemindaian.
- Kode QR mengikuti alamat situs yang sedang dibuka; alamat lokal hanya bisa dibuka dari perangkat sendiri.
- Tombol **Ulangi** kembali ke amplop tertutup; ketuk **Buka suratmu** untuk menjalankan animasi sebelum masuk lagi ke halaman Selamat Datang.
- Setelah amplop dibuka, ada 13 halaman scrapbook yang berpindah dengan tombol **Next**.
- Halaman kata kunci memiliki jawaban benar `090106` dan pesan khusus jika salah.
- Sebelum ucapan terima kasih, tangkap lima hati dalam 12 detik untuk membuka pesan.
- Rangkai kata **SYUKUR**, cocokkan tiga pasangan simbol, dan jawab kuis tiga pertanyaan. Setiap game wajib diselesaikan untuk membuka halaman berikutnya.
- Sebelum ucapan terakhir, tekan dan tahan tombol di bawah hati sampai meter sayang terisi 100%.
- Permainan diselang-seling dengan slide cerita agar setiap game diikuti halaman non-game.
- Rangkaian halaman berisi sampul, ucapan, alasan berterima kasih, kolase kenangan, buket bunga, dan penutup.
- Animasi perpindahan halaman dibuat dengan GSAP; kartu game membalik dan bunga bergerak.
- Tampilan responsif untuk desktop, tablet, dan ponsel.
- Panduan penggunaan dan pengubahan konten.

## Persyaratan sistem

- Node.js 20.19+ atau 22.12+ (disarankan versi LTS terbaru yang kompatibel).
- npm.
- Visual Studio Code (opsional).

## Menjalankan proyek

1. Buka folder proyek di VS Code.
2. Buka terminal pada folder proyek.
3. Jalankan perintah berikut:

   ```bash
   npm install
   npm run dev
   ```

4. Buka alamat lokal yang muncul di terminal, biasanya `http://localhost:5173/`.

## Mengganti foto

Buka folder `public/assets/images/`. Saat ini tersedia tiga ilustrasi contoh:

- `memory-01.svg`
- `memory-02.svg`
- `memory-03.svg`

Untuk memakai foto sendiri, simpan foto di folder tersebut (misalnya `foto-uun-01.jpg`). Ubah daftar `gallery` di `src/data/content.js` dan daftar `photos` di `src/components/ThankYouJourney.jsx`. Contoh entri galeri:

```js
{
  src: `${import.meta.env.BASE_URL}assets/images/photo-uun-01.jpg`,
  alt: 'Foto kenangan kami',
  caption: 'Hari kesukaan kita',
  tag: '01 / MOMEN KITA',
}
```

Pastikan orang-orang di dalam foto menyetujui penggunaan dan pengunggahannya.

## Mengganti kenangan dan surat

- Linimasa: ubah daftar `memories` di `src/data/content.js`.
- Galeri: ubah daftar `gallery` di `src/data/content.js`.
- Surat terima kasih: ubah teks `thankYouLetter` di `src/data/content.js`.
- Nama panggilan dan teks: cari kata `Uun` di `src/` lalu sesuaikan.
- Kata kunci: ubah nilai `correctKey` di `src/components/ThankYouJourney.jsx`.
- Isi halaman scrapbook dan pilihan foto: ubah teks dan daftar `photos` di `src/components/ThankYouJourney.jsx`.

## Menambahkan musik

File audio tidak disertakan agar kamu bisa memilih lagu yang boleh digunakan. Salin berkas MP3 milikmu atau audio berlisensi ke:

`public/assets/music/thank-you.mp3`

Nama berkas harus `thank-you.mp3`. Tombol **Musik kenangan** di kanan atas digunakan untuk memutar atau menjeda musik. Browser biasanya hanya mengizinkan audio mulai setelah pengunjung menekan tombol.

## Hosting gratis dengan GitHub Pages

Workflow GitHub Actions di `.github/workflows/deploy.yml` akan membangun dan menerbitkan situs setiap kali perubahan di-push ke branch `main` atau `master`.

1. Buat repository **public** baru di GitHub. GitHub Pages gratis memerlukan repository public untuk penggunaan ini, sehingga kode sumber juga dapat dilihat orang lain.
2. Unggah/push seluruh isi proyek ke repository tersebut, termasuk `package-lock.json` dan folder `.github/workflows/`.
3. Di repository GitHub, buka **Settings → Pages**, lalu pada **Build and deployment → Source** pilih **GitHub Actions**.
4. Buka tab **Actions** dan tunggu workflow **Deploy to GitHub Pages** selesai.
5. Situs akan tersedia di `https://<username>.github.io/<nama-repository>/`. Jika nama repository adalah `<username>.github.io`, alamatnya `https://<username>.github.io/`.

Untuk membagikan kode QR kepada orang lain:

1. Buka URL GitHub Pages setelah workflow berhasil.
2. Pilih **Bagikan QR**; kode akan memakai URL publik tersebut.
3. Pindai QR dari perangkat lain atau salin tautan untuk dibagikan.

QR ditampilkan sebagai siluet hati dengan QR standar utuh di tengah agar mudah dipindai. QR yang dibuat saat situs masih di `localhost` hanya berlaku di perangkat sendiri.

Untuk membuat build lokal:

```bash
npm run build
npm run preview
```

Hasil build berada di folder `dist/`.

## Struktur proyek

```text
A-Little-Surprise-For-Uun/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   └── assets/
│       ├── images/
│       │   ├── memory-01.svg
│       │   ├── memory-02.svg
│       │   └── memory-03.svg
│       └── music/
│           └── README.txt
├── src/
│   ├── components/
│   │   ├── EnvelopeIntro.jsx
│   │   ├── FinalSurprise.jsx
│   │   ├── GallerySection.jsx
│   │   ├── HeartSendButton.jsx
│   │   ├── HeroSection.jsx
│   │   ├── LetterSection.jsx
│   │   ├── LoveLetterModal.jsx
│   │   ├── LoveStrip.jsx
│   │   ├── MainNavigation.jsx
│   │   ├── MemoriesSection.jsx
│   │   ├── MusicPlayer.jsx
│   │   ├── PhotoLightbox.jsx
│   │   ├── ScrollControls.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── SiteFooter.jsx
│   │   └── ThankYouJourney.jsx
│   ├── data/
│   │   └── content.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```
