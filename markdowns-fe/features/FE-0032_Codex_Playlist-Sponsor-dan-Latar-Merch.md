---
id: FE-0032
tipe: Components(VideoSponsor)+Slides(Merchandise)
author: Codex
fitur: Playlist empat sponsor dan background merchandise terbaru
tanggal: 2026-12-08
status_integrasi: Masih Dummy Data
---

VideoSponsor adalah pemutar native tunggal dengan playlist Rexona, Lightplus,
Maxim, dan OTOKI Ramen. Akhir video memajukan pilihan dan akhir playlist kembali
ke Rexona. Pilihan sponsor tersedia di atas pemutar; autoplay dimulai tanpa
suara, dengan kontrol suara/playback tetap tersedia. MP4 lokal dioptimalkan
untuk web dan video portrait memakai object-contain. Sumber tetap terpusat di
VIDEO_LANDING, belum membaca Admin Content.

Background merchandise diperbarui dari Final > Merch Catalog, frame 337:389
pada halaman 198:38. Geometri SVG dipertahankan dan enam teksturnya dipisahkan
menjadi WebP lokal. Pohon ditambatkan ke atas dan ornamen bawah ke dasar katalog.
Judul, kartu, keranjang, dan checkout tetap berupa UI interaktif yang sudah ada.

Validasi: lint, typecheck, build; Chromium desktop 1440 dan mobile 390 px;
keempat video bisa autoplay, maju saat selesai, mengulang playlist, dan dipilih
manual. Halaman merchandise tidak meluber horizontal dan tidak ada page error.
