---
id: FE-0031
tipe: Components(PopupTiket)+Slides(LandingPage)
author: Codex
fitur: Video sponsor, popup tiket, dan koreksi Blitar
tanggal: 2026-12-02
status_integrasi: Masih Dummy Data
---

Bagian trailer memakai judul A Word From Our Sponsors dan preview Drive
video sponsor yang diberikan tim. Judul dan URL tetap terpusat pada
VIDEO_LANDING. Tautan ke Drive tersedia sebagai alternatif pemutar.
Sumber belum terhubung ke Admin Content dan perlu akses publik di Drive.

Popup tiket muncul sekali per sesi tab pada kunjungan pertama, memakai
ButtonPesanTiket dan URL Yesplis yang sudah ada. Modal native mendukung
Escape, tombol tutup, dan navigasi keyboard. Asal CASA diperbaiki ke Blitar.

Background merchandise menunggu aset/frame baru. Copy pengambilan sudah
benar setelah pull, sehingga tidak diubah lagi. Slot video memakai materi
sponsor terbaru, bukan sekaligus ditambah Reels dari permintaan sebelumnya.

Validasi: lint, typecheck, build, dan pemeriksaan browser 320/390/1440 px.
Popup sekali per sesi, link tiket, URL iframe sponsor dan copy merch dicek.
