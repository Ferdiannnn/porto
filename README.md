# Portofolio Ferdian

Portofolio freelance full-stack developer dalam bahasa Inggris dan Indonesia. Situs menampilkan layanan pengembangan web, mobile, dan REST API, galeri konsep proyek, proses kerja, dan formulir untuk menyiapkan brief.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka [localhost:3000](http://localhost:3000) untuk versi bahasa Inggris atau [localhost:3000/id](http://localhost:3000/id) untuk versi bahasa Indonesia. Pilihan EN/ID di navigasi membuka URL bahasa yang dipilih, sehingga bahasa tetap sama ketika halaman dimuat ulang atau tautannya dibagikan.

## Kontak dan isi portofolio

Atur `PORTFOLIO_EMAIL` ke alamat email bisnis Anda di `.env.local`, lalu mulai ulang server. Untuk deployment, atur variabel yang sama di lingkungan build. Setelah variabel aktif, bagian kontak menampilkan alamat tersebut dan calon klien bisa membuka aplikasi email dengan brief yang sudah terisi. Pengunjung juga bisa menyalin brief dari halaman.

Teks layanan, proyek, dan formulir tersimpan di [app/copy/en.ts](app/copy/en.ts) dan [app/copy/id.ts](app/copy/id.ts). Ketiga entri yang ditampilkan oleh [app/project-gallery.tsx](app/project-gallery.tsx) merupakan konsep. Saat proyek nyata siap ditampilkan, isi entri dengan kontribusi Anda, tangkapan layar, dan tautan demo atau repositori yang bisa dibagikan.

Ilustrasi [full-stack-hero.webp](public/full-stack-hero.webp) dibuat dengan ImageGen bawaan. Prompt yang digunakan tercantum di bawah.

> Use case: stylized-concept. Create a single landscape 4:3 website hero illustration for an understated premium full-stack engineering portfolio. Center a large exploded isometric stack of three aligned translucent square circuit boards viewed from a 3/4 top-down angle. Floating top board features an etched coding glyph </> formed from geometric luminous strokes; middle plate is intricate graphite circuitry with small lime highlights; lower layer a wider near-black square base floating over a faint PCB grid. The three slabs are distinct, separated by air, linked by thin vertical light trails. Accent exactly acidic spring lime #baf765 for precision edges, a few pinpoint nodes and reflections. Graphite-black background #0c0e0d, fully fades to that solid color toward all four edges, vignette. Restrained cinematic 3D product render, sophisticated and believable black glass and etched metal, small thin circuit traces connecting outwards, crisp fine detail, controlled green glow; dark charcoal predominates. Keep the illustration centered with room around every board for responsive cropping. No humans, no other objects, no words, no labels, no numbers, no branding, no watermarks, no purple or blue.

## Memeriksa perubahan

```bash
npm run lint
npm run build
```
