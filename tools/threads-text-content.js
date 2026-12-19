// Posting teks harian Threads (tools/threads-text.js, 1 per hari). Diambil urut dari atas yang belum diposting.
// Kategori: brand (personal branding Bali Are Property), buyer (menarik calon pembeli), owner (menarik pemilik yang mau jual),
// diskusi (memancing komentar), edukasi (aturan/tips properti), tips (lain-lain).
// Batas Threads 500 karakter (dihitung byte UTF-8; emoji ±4 byte) — skrip menolak teks yang terlalu panjang.
// Fakta aturan/pajak hanya yang sudah dipakai di website (kalkulator, carousel edukasi). Topik: "Real Estate" atau "Bali".
// Topik baru: tambahkan di AKHIR array dengan id unik.
const POSTS = [
  { id: "brand-perkenalan", cat: "brand", topic: "Real Estate", text:
`Halo Threads 👋 Kami Bali Are Property, agen properti independen di Bali sejak 2009.

Fokus kami: tanah, villa & rumah di Kuta Selatan (Ungasan, Jimbaran, Pecatu, Uluwatu, Pandawa) dan Kuta Utara (Canggu, Berawa, Pererenan).

Di sini kami akan berbagi listing, info aturan properti, dan cerita lapangan.

Follow ya kalau sedang cari properti di Bali 🏝️` },

  { id: "buyer-cari-apa", cat: "buyer", topic: "Real Estate", text:
`Sedang cari properti di Bali? Ceritakan kebutuhanmu di kolom komentar 👇

• Tanah, villa, atau rumah?
• Area incaran?
• Budget kisaran?

Kami bantu carikan yang cocok, termasuk listing yang belum tayang di website.
Atau langsung WA: +62 812 868 080` },

  { id: "owner-titip-jual", cat: "owner", topic: "Real Estate", text:
`Punya tanah atau villa di Bali dan ingin dijual? 🏡

Listing di Bali Are Property tayang di website 3 bahasa (Indonesia, English, Русский) dan otomatis dipromosikan ke Instagram, Threads & Facebook.

Kirim data & foto propertinya ke WA +62 812 868 080 atau isi form "List your property" di baliareproperty.com` },

  { id: "diskusi-area-favorit", cat: "diskusi", topic: "Bali", text:
`Kalau punya budget untuk 1 villa di Bali, kamu pilih tinggal di mana? 🤔

1️⃣ Canggu / Pererenan — ramai, kafe & beach club
2️⃣ Uluwatu / Ungasan — tebing, laut, lebih tenang
3️⃣ Ubud — sawah, hutan, budaya
4️⃣ Nusa Dua / Jimbaran — rapi, dekat bandara

Tulis jawaban + alasannya di komentar 👇` },

  { id: "edu-shm-hgb-leasehold", cat: "edukasi", topic: "Real Estate", text:
`Beda SHM, HGB & leasehold, singkatnya:

📗 SHM (Hak Milik) — kepemilikan terkuat, hanya untuk WNI perorangan.
📘 HGB — hak membangun dengan jangka waktu, umum dipakai perusahaan/PT.
📙 Leasehold — sewa jangka panjang (mis. 20–30 tahun) lewat akta notaris; tanah tetap milik pemilik.

Sebelum DP, pastikan jenis hak & masa berlakunya sesuai rencanamu.
Informasi umum, bukan nasihat hukum.` },

  { id: "brand-cara-kerja", cat: "brand", topic: "Real Estate", text:
`Cara kami bekerja di Bali Are Property:

✅ Cek lokasi & dokumen dasar sebelum listing tayang
✅ Harga & spesifikasi ditulis jelas, bisa diunduh PDF
✅ Survei lokasi ditemani langsung
✅ Pendampingan sampai notaris/PPAT

Tidak ada yang lebih penting dari buyer & owner yang sama-sama tenang.
baliareproperty.com` },

  { id: "tips-cek-sebelum-dp", cat: "tips", topic: "Real Estate", text:
`5 hal yang wajib dicek sebelum bayar DP tanah di Bali:

1. Sertifikat asli & cek di BPN
2. Zona/peruntukan lahan (RDTR)
3. Akses jalan: lebar & statusnya
4. Batas tanah sesuai patok & ukuran
5. Tidak dalam sengketa / jaminan bank

Simpan postingan ini untuk nanti 📌` },

  { id: "buyer-villa-sewa", cat: "buyer", topic: "Bali", text:
`Cari villa untuk disewakan harian di Bali? 💡

Yang paling menentukan hasil sewa biasanya: lokasi, jumlah kamar, kolam renang, dan izin usaha akomodasi.

Kami punya pilihan villa siap huni & siap sewa di Ungasan, Jimbaran, Canggu, Pererenan.
Lihat daftarnya: baliareproperty.com/listings.html` },

  { id: "diskusi-tanah-atau-villa", cat: "diskusi", topic: "Real Estate", text:
`Pertanyaan klasik investor Bali:

Lebih baik beli TANAH lalu bangun sendiri, atau beli VILLA jadi? 🏗️🏡

Tanah: lebih fleksibel, tapi butuh waktu & urus izin.
Villa jadi: langsung bisa dipakai/disewakan.

Kamu tim yang mana? Tulis di komentar 👇` },

  { id: "edu-biaya-beli", cat: "edukasi", topic: "Real Estate", text:
`Beli properti di Bali, siapkan biaya di luar harga:

🧾 BPHTB (pembeli): 5% × (harga − NPOPTKP)
🧾 PPh (penjual): 2,5% dari harga
🧾 Honor PPAT: maksimal 1%
🧾 PNBP balik nama di BPN

Hitung cepat dengan kalkulator gratis di baliareproperty.com/kalkulator.html
Bukan nasihat pajak — cek lagi ke notaris/PPAT.` },

  { id: "owner-foto-bagus", cat: "owner", topic: "Real Estate", text:
`Tips untuk pemilik yang ingin propertinya cepat laku 📸

• Foto saat cahaya bagus (pagi/sore), tampak depan + semua ruangan
• Siapkan salinan sertifikat & PBG/IMB
• Tentukan harga realistis sesuai pasar sekitar
• Cantumkan luas tanah, bangunan & lebar jalan

Mau dibantu pasarkan? WA +62 812 868 080` },

  { id: "brand-kuta-selatan", cat: "brand", topic: "Bali", text:
`Kenapa kami fokus di Kuta Selatan? 🌊

Ungasan, Jimbaran, Pecatu, Uluwatu & Pandawa terus berkembang: villa, resort, beach club, dan akses jalan makin baik.

Sejak 2009 kami bolak-balik di area ini, jadi kami tahu jalan kecilnya, harga wajarnya, dan lahan mana yang punya view laut.

Ada pertanyaan soal area ini? Tanya saja 👇` },

  { id: "diskusi-budget", cat: "diskusi", topic: "Real Estate", text:
`Jujur-jujuran 😄

Menurutmu berapa budget minimal untuk punya villa kecil dengan kolam renang di Bali sekarang?

A. < Rp3 M
B. Rp3–5 M
C. Rp5–10 M
D. > Rp10 M

Jawab di komentar, nanti kami share contoh listing nyata di tiap kisaran.` },

  { id: "edu-zona", cat: "edukasi", topic: "Real Estate", text:
`Warna zona di peta tata ruang Bali (panduan umum):

🌸 Pink — pariwisata (hotel, resort, villa sewa)
💛 Kuning — permukiman
❤️ Merah — perdagangan & jasa
💚 Hijau — lahan pertanian, dilindungi
🤎 Cokelat — cagar budaya

Cek zona di RDTR sebelum membeli. Yang berlaku tetap dokumen tata ruang resmi.` },

  { id: "buyer-wna", cat: "buyer", topic: "Bali", text:
`Untuk teman-teman WNA yang ingin punya rumah di Bali 🌏

Ada jalur resmi: Hak Pakai. Untuk rumah tapak di Bali, harga minimal Rp5 miliar (Kepmen ATR/BPN 1241/2022).

Hindari skema pinjam nama (nominee). Kami bantu cari properti & hubungkan dengan notaris.
English/Russian? Welcome — DM us. Bukan nasihat hukum.` },

  { id: "tips-survei", cat: "tips", topic: "Real Estate", text:
`Checklist saat survei lokasi properti 🔍

☐ Datang pagi & malam (cek suasana & penerangan)
☐ Coba akses jalan pakai mobil
☐ Cek sumber air & daya listrik
☐ Lihat bangunan sekitar & rencana proyek di dekatnya
☐ Tanya warga soal banjir/genangan

Mau survei listing kami? Jadwalkan via WA +62 812 868 080` },

  { id: "owner-harga", cat: "owner", topic: "Real Estate", text:
`Pemilik tanah sering bertanya: "Berapa harga wajar tanah saya?" 🤔

Yang memengaruhi: lokasi & akses, lebar depan, zona, view, legalitas, dan harga tanah sekitar yang benar-benar terjual.

Kirim lokasi (Google Maps) & luas tanahmu ke WA +62 812 868 080 — kami bantu gambaran harga pasarnya.` },

  { id: "diskusi-pengalaman", cat: "diskusi", topic: "Real Estate", text:
`Buat yang sudah pernah beli properti di Bali:

Apa satu hal yang kamu harap sudah tahu SEBELUM membeli? 🙏

Ceritamu bisa sangat membantu yang baru mau mulai. Tulis di komentar 👇` },

  { id: "edu-pbg", cat: "edukasi", topic: "Real Estate", text:
`IMB sudah diganti PBG (Persetujuan Bangunan Gedung) sejak PP 16/2021.

✔️ IMB lama tetap berlaku
✔️ PBG diurus online lewat SIMBG
✔️ Setelah bangunan jadi, ada SLF (Sertifikat Laik Fungsi)

Saat membeli villa/rumah, minta salinan IMB/PBG & cek fungsi bangunannya sesuai rencanamu.
Informasi umum, bukan nasihat hukum.` },

  { id: "brand-3-bahasa", cat: "brand", topic: "Real Estate", text:
`Pembeli properti Bali datang dari mana saja 🌍

Karena itu website kami tersedia dalam 3 bahasa: Indonesia, English & Русский — lengkap dengan harga perkiraan dalam USD/EUR, foto, dan PDF 1 halaman tiap listing.

Cek di baliareproperty.com dan bagikan ke teman yang sedang cari properti di Bali 🙌` },

  { id: "buyer-tanah-kecil", cat: "buyer", topic: "Real Estate", text:
`Cari tanah kecil untuk bangun villa pribadi di Bukit? 🏝️

Ada kavling mulai ±1 are di kompleks villa Labuan Sait dan ±2 are di Ungasan, sampai lahan besar untuk proyek resort.

Lihat semua tanah tersedia: baliareproperty.com/listings.html
Atau DM kami luas & budget yang kamu cari.` },

  { id: "diskusi-canggu-uluwatu", cat: "diskusi", topic: "Bali", text:
`Debat santai 🔥

Untuk investasi villa sewa 5 tahun ke depan, mana yang lebih menjanjikan:

🏄 Canggu / Pererenan
🌅 Uluwatu / Ungasan

Kasih alasanmu di komentar. Kami juga akan share pandangan kami dari lapangan.` },

  { id: "edu-sempadan", cat: "edukasi", topic: "Real Estate", text:
`Mau beli tanah dekat pantai atau tebing? Kenali dulu "sempadan" 🌊

Sempadan adalah jarak dari garis pantai/tebing/sungai yang dibatasi untuk bangunan. Aturannya bisa membuat sebagian lahan tidak bisa dibangun.

Selalu cek RDTR & ketentuan sempadan di lokasi sebelum membeli.
Informasi umum, bukan nasihat hukum.` },

  { id: "owner-eksklusif", cat: "owner", topic: "Real Estate", text:
`Kenapa memasarkan properti lewat satu agen terpercaya bisa lebih efektif? 🤝

• Harga tidak simpang siur di banyak grup
• Data & foto konsisten
• Calon pembeli disaring dulu sebelum survei
• Pemilik cukup satu pintu komunikasi

Ingin propertimu kami pasarkan? WA +62 812 868 080` },

  { id: "tips-negosiasi", cat: "tips", topic: "Real Estate", text:
`Tips negosiasi harga properti yang sehat 💬

1. Riset harga sekitar dulu
2. Tunjukkan keseriusan (siap DP / sudah survei)
3. Tawar dengan alasan, bukan asal potong
4. Sepakati juga siapa bayar biaya apa (pajak, notaris)
5. Tuangkan semua kesepakatan secara tertulis

Ada tips lain? Tambahkan di komentar 👇` },

  { id: "brand-terima-kasih", cat: "brand", topic: "Real Estate", text:
`Terima kasih untuk semua buyer & owner yang sudah mempercayakan propertinya kepada kami sejak 2009 🙏

Setiap transaksi berawal dari satu pesan WA atau satu komentar seperti di sini.

Kalau kamu sedang mencari atau ingin menjual properti di Bali, mulai obrolannya hari ini: +62 812 868 080` },

  { id: "diskusi-kebutuhan", cat: "diskusi", topic: "Real Estate", text:
`Isi titik-titik ini 👇

"Kalau punya properti di Bali, saya ingin ____."

Tinggal sendiri? Disewakan? Untuk pensiun? Usaha kafe?
Jawaban paling unik akan kami bahas di postingan berikutnya 😄` },

  { id: "edu-cek-sertifikat", cat: "edukasi", topic: "Real Estate", text:
`Cara aman cek sertifikat tanah sebelum transaksi 📄

1. Minta salinan sertifikat dari penjual
2. Cocokkan nama, luas & lokasi dengan kondisi lapangan
3. Cek keabsahan melalui PPAT/notaris di BPN setempat
4. Pastikan tidak ada blokir atau hak tanggungan

Di Bali Are Property, langkah ini kami dampingi.
Informasi umum, bukan nasihat hukum.` },

  { id: "buyer-pdf", cat: "buyer", topic: "Real Estate", text:
`Tahu tidak? Setiap listing di baliareproperty.com bisa diunduh sebagai PDF 1 halaman 📄

Praktis untuk dikirim ke pasangan, keluarga, atau partner investasi sebelum survei.

Buka listing yang kamu suka → tekan "Download PDF".` },

  { id: "owner-cara-listing", cat: "owner", topic: "Real Estate", text:
`Cara listing properti di Bali Are Property, cukup 3 langkah:

1️⃣ Kirim lokasi (Google Maps), luas tanah/bangunan & harga
2️⃣ Kirim foto (boleh langsung dari HP) atau link Google Drive
3️⃣ Kami susun listing 3 bahasa & promosikan

WA: +62 812 868 080` },

  { id: "buyer-utas-kuta-selatan-7", cat: "buyer", topic: "Real Estate", text:
`Daftar tanah & villa di Jimbaran, Ungasan, Pecatu, Uluwatu, Pandawa, Balangan (lengkap foto, harga, sertifikat & zonasi):
👉 baliareproperty.com

Viewing gratis, chat WA 0812 868 080.
Repost kalau ada temanmu yang "cuma liburan" tapi tiap hari buka listing tanah 😂` },

  { id: "buyer-utas-kuta-selatan-2", cat: "buyer", topic: "Bali", text:
`Kuta Selatan itu "Bukit": Jimbaran, Ungasan, Pecatu, Uluwatu, Kutuh, Pandawa, Balangan, Nusa Dua.

Ciri khasnya:
🌊 view laut
🏄 surfer di mana-mana
☕ kafe estetik tiap 200 meter
🛵 tanjakan yang bikin motor matic berdoa

Cari tanah atau villa di Bukit? baliareproperty.com · WA 0812 868 080` },

  // ---- Tambahan 19 Des 2026 (permintaan pemilik: tambah followers) — lebih banyak pertanyaan, opini & polling.
  // Posting dengan `poll` dipilih otomatis 1x per minggu oleh threads-text.js.
  { id: "poll-pilih-properti", cat: "diskusi", topic: "Real Estate", poll: ["Tanah, bangun sendiri", "Villa siap huni", "Rumah tinggal", "Belum kepikiran"], text:
`Pertanyaan serius 🙋‍♂️

Kalau hari ini kamu beli properti pertama di Bali, pilih yang mana?

Vote dulu, lalu tulis alasannya di komentar 👇` },

  { id: "diskusi-sewa-atau-beli", cat: "diskusi", topic: "Bali", text:
`Tinggal lama di Bali: lebih baik sewa atau beli?

🏠 Sewa: fleksibel, bisa pindah area kapan saja
🔑 Beli: aset sendiri, bisa disewakan saat pulang

Kamu pilih yang mana, dan kenapa? Kami penasaran 👇` },

  { id: "opini-view-laut", cat: "diskusi", topic: "Bali", text:
`Opini yang mungkin nggak populer:

Tanah view laut belum tentu investasi terbaik.

Yang sering lebih menentukan: akses jalan, zonasi yang jelas, dan jarak ke pantai/kafe yang ramai.

Setuju atau nggak? Kasih alasanmu 👇` },

  { id: "brand-hari-agen", cat: "brand", topic: "Real Estate", text:
`Satu hari jadi agen properti di Bali:

☀️ Pagi: survei tanah di Bukit, cek patok & akses jalan
🛵 Siang: antar calon pembeli lihat villa
📄 Sore: cek berkas sertifikat & zonasi
📱 Malam: balas chat "masih ada?" 😄

Mau lihat isi hari kami yang lain? Follow biar nggak ketinggalan.` },

  { id: "buyer-ceritakan-budget", cat: "buyer", topic: "Real Estate", text:
`Coba main tebak-tebakan 🎯

Tulis di komentar: budget + area incaran + jenis properti.
Contoh: "Rp3 M, Ungasan, tanah"

Kami balas dengan gambaran apa yang realistis didapat di sana. Gratis, tanpa harus beli.` },

  { id: "diskusi-kerja-dari-bali", cat: "diskusi", topic: "Bali", text:
`Buat yang kerja remote:

Kalau bisa pindah ke Bali 1 tahun, kamu pilih tinggal di mana?

🏄 Canggu / Pererenan
🌊 Uluwatu / Bukit
🌿 Ubud
🏙️ Sanur / Denpasar

Kenapa? Penasaran alasan kalian 👇` },

  { id: "owner-pertanyaan-jual", cat: "owner", topic: "Real Estate", text:
`Untuk pemilik tanah atau villa di Bali:

Apa yang bikin kamu belum mau jual / titip jual ke agen?

Takut harga dijatuhkan? Takut ribet? Belum tahu harga pasarnya?

Komentar aja, kami jawab apa adanya. Kalau penasaran harga, coba estimasi gratis di baliareproperty.com` },

  { id: "edu-are-meter", cat: "edukasi", topic: "Real Estate", text:
`Kuis kecil 🧮

Di Bali, harga tanah sering ditulis "per are".
1 are = berapa m²?

Jawab di komentar tanpa googling ya 😄
(jawabannya ada di halaman harga tanah per area di baliareproperty.com)` },

  { id: "poll-area-favorit", cat: "diskusi", topic: "Bali", poll: ["Kuta Selatan (Bukit)", "Kuta Utara (Canggu dsk)", "Ubud & Gianyar", "Tabanan / lainnya"], text:
`Polling minggu ini 🗳️

Menurutmu, area mana di Bali yang paling menarik untuk beli properti tahun depan?

Vote, lalu kasih alasanmu di komentar. Kami penasaran beda pendapat buyer lokal & luar negeri.` },

  { id: "diskusi-salah-beli", cat: "diskusi", topic: "Real Estate", text:
`Cerita dong 🙏

Pernah lihat (atau ngalamin) orang yang menyesal beli tanah/villa di Bali?

Apa penyebabnya? Akses jalan? Zonasi? Harga ketinggian? Sertifikat?

Ceritamu bisa menyelamatkan orang lain dari kesalahan yang sama 👇` },

  { id: "tips-tanya-ke-agen", cat: "tips", topic: "Real Estate", text:
`5 pertanyaan wajib ke agen sebelum survei tanah:

1. Sertifikatnya apa? SHM atau HGB?
2. Zonasinya apa?
3. Akses jalan lebar berapa?
4. Harga nett atau masih nego?
5. Boleh minta foto & lokasi dulu?

Ada pertanyaan lain yang menurutmu wajib? Tambahkan di komentar 👇` },

  { id: "opini-leasehold", cat: "diskusi", topic: "Real Estate", text:
`Leasehold 25–30 tahun:
jebakan atau peluang?

Ada yang bilang "uang hilang karena tanahnya bukan milik kita".
Ada juga yang bilang "modal lebih kecil, sewa harian bisa cepat balik modal".

Kamu tim mana? Debat sehat di komentar 👇` },

  { id: "buyer-listing-pilihan", cat: "buyer", topic: "Real Estate", text:
`Tantangan buat kamu 👀

Buka baliareproperty.com, pilih 1 listing yang paling menarik buatmu, lalu tulis di komentar kenapa.

Yang alasannya paling masuk akal kami ajak survei bareng (gratis) kalau sedang di Bali.` },

  { id: "brand-pertanyaan-terbanyak", cat: "brand", topic: "Real Estate", text:
`Pertanyaan yang paling sering masuk ke WA kami:

1. "Masih ada?"
2. "Bisa nego?"
3. "Lokasi tepatnya di mana?"
4. "Orang asing boleh beli?"

Jawaban nomor 4 paling panjang 😅
Mau kami bahas di posting berikutnya? Balas "4" di komentar.` },

  { id: "diskusi-tanah-vs-emas", cat: "diskusi", topic: "Real Estate", text:
`Punya dana nganggur, mana yang kamu pilih:

🏝️ Tanah di Bali
🥇 Emas
📈 Saham / reksa dana
🏦 Deposito

Bukan nasihat investasi, cuma penasaran cara pikir kalian. Tulis pilihan + alasannya 👇` },

  { id: "owner-foto-hp", cat: "owner", topic: "Real Estate", text:
`Pemilik properti, coba cek galeri HP kamu:

Foto tanah/villa yang kamu punya sekarang sudah cukup buat menarik pembeli?

Tips cepat: foto siang hari, dari 4 sudut, jalan masuk, dan pemandangan sekitar.

Mau kami nilai fotomu? Kirim lewat WA 0812 868 080.` },

  { id: "poll-freehold-leasehold", cat: "diskusi", topic: "Real Estate", poll: ["Freehold (SHM)", "Leasehold 25–30 th", "Tergantung harga", "Masih bingung bedanya"], text:
`Polling minggu ini 🗳️

Kalau beli villa di Bali, kamu lebih pilih freehold atau leasehold?

Yang pilih "masih bingung", tulis pertanyaanmu di komentar, kami jelaskan dengan bahasa sederhana.` },

  { id: "diskusi-hal-kecil", cat: "diskusi", topic: "Bali", text:
`Hal kecil yang bikin kamu jatuh cinta sama Bali?

Buat kami: bau dupa pagi-pagi, canang di depan toko, dan sunset di Bukit yang nggak pernah sama tiap hari 🌅

Giliran kamu 👇` },

  { id: "edu-biaya-tersembunyi", cat: "edukasi", topic: "Real Estate", text:
`Banyak buyer cuma siapkan uang sebesar harga tanah. Padahal ada biaya lain:

• BPHTB (pajak pembeli)
• Honor notaris/PPAT
• Biaya balik nama
• PPh untuk penjual

Mau tahu kira-kira totalnya? Coba kalkulator biaya beli di baliareproperty.com

Biaya apa lagi yang sering kelupaan? 👇` },

  { id: "brand-kenapa-bali", cat: "brand", topic: "Bali", text:
`Kenapa kami fokus di Bali sejak 2009?

Karena tiap tahun selalu ada yang baru: area yang dulu sepi jadi ramai, jalan baru dibuka, pembeli datang dari negara yang berbeda.

Kamu sendiri pertama kali ke Bali tahun berapa? Dan area mana yang paling berubah menurutmu? 👇` },

  { id: "buyer-tanya-apa-saja", cat: "buyer", topic: "Real Estate", text:
`Sesi tanya jawab 🙋‍♂️

Tanya APA SAJA soal beli tanah, villa, atau rumah di Bali di kolom komentar.

Harga per area, sertifikat, zonasi, proses beli, biaya notaris... semua kami jawab di sini.` },

  { id: "diskusi-villa-impian", cat: "diskusi", topic: "Bali", text:
`Villa impianmu di Bali itu kayak gimana?

🏊 Private pool
🌾 View sawah
🌊 View laut
🛏️ Berapa kamar?
📍 Area mana?

Tulis versi kamu di komentar. Siapa tahu ada di listing kami 😉` },

  { id: "poll-penting-tanah", cat: "diskusi", topic: "Real Estate", poll: ["View laut / sawah", "Akses jalan lebar", "Zonasi jelas", "Harga per are"], text:
`Polling minggu ini 🗳️

Saat pilih tanah di Bali, apa yang PALING kamu utamakan?

Cuma boleh pilih satu 😄 Alasannya tulis di komentar.` },

  { id: "tips-follow-listing", cat: "tips", topic: "Real Estate", text:
`Cara paling gampang pantau listing baru di Bali:

1. Follow akun ini di Threads
2. Aktifkan notifikasi 🔔
3. Atau gabung channel Telegram t.me/baliareproperty

Listing bagus biasanya cepat ditanya orang. Yang tahu duluan, yang dapat duluan.` },

  { id: "poll-budget", cat: "diskusi", topic: "Real Estate", poll: ["< Rp2 M", "Rp2–5 M", "Rp5–10 M", "> Rp10 M"], text:
`Polling anonim 🗳️

Kalau beli properti di Bali, budget kamu kira-kira di kisaran mana?

Hasilnya kami pakai untuk memilih listing yang kami tampilkan ke depan. Tidak ada yang tahu kamu vote apa 😉` }
];

module.exports = { POSTS };
