// Isi halaman News (berita properti Bali). Urut dari TERBARU. Berita baru ditambahkan di AWAL array.
// Setiap berita: slug, date (tanggal terbit di website), sources [{t,u}], lalu id/en/ru: {tag, title, summary, body:[blok]}
// Blok: {h} {p} {ul:[...]} {note}
// ig (untuk carousel Instagram mingguan, Bahasa Indonesia, singkat): {stat: angka utama ≤9 karakter, statL: keterangan angka, h: judul slide ≤60 karakter,
//    pts: [3 fakta ≤70 karakter], arti: 1 kalimat "artinya bagi Anda" ≤110 karakter}. Tanpa ig, slide dibuat otomatis dari judul & isi.
const NEWS = [
  {
    "slug": "okupansi-villa-bali-november-2026-brixfox-uluwatu-tertinggi",
    "date": "2026-12-28",
    "ig": {
      "stat": "42,9%",
      "statL": "okupansi rata-rata villa Airbnb di Bali, November 2026 (Oktober 52,1%)",
      "h": "Okupansi villa Bali turun, Uluwatu tetap teratas",
      "pts": [
        "Uluwatu 57,7%, Pererenan 51,8%, Canggu 51,6% (November 2026)",
        "276 villa yang dijual turunkan harga, umumnya ±10%; ±110 menaikkan",
        "±9.000 villa dijual, median US$299.000, 86% leasehold"
      ],
      "arti": "Hitung ROI dengan bulan sepi: imbal bersih median Bingin 5,1%, Uluwatu 4,6%, Jimbaran 2,2%."
    },
    "sources": [
      {
        "t": "The Bali Times – Bali Villa Occupancy Drops to 42.9% as Wet Season Begins (15 Des 2026)",
        "u": "https://thebalitimes.com/the-island/bali-villa-occupancy-drops-november-2026/"
      }
    ],
    "id": {
      "tag": "Data pasar villa",
      "title": "Okupansi villa Bali turun ke 42,9% pada November 2026; Uluwatu tetap tertinggi, 276 villa dijual turunkan harga",
      "summary": "Laporan bulanan Brixfox mencatat okupansi villa Airbnb di Bali turun dari 52,1% (Oktober) ke 42,9% (November 2026), sementara tarif rata-rata naik tipis ke US$242. Uluwatu tetap teratas dengan 57,7%.",
      "body": [
        {
          "p": "Musim hujan mulai terasa di pasar villa sewa. Laporan pasar properti bulanan Brixfox, yang dikutip The Bali Times pada 15 Desember 2026, mencatat okupansi rata-rata villa di Bali turun 9,2 poin persentase, dari 52,1% pada Oktober menjadi 42,9% pada November 2026. Data diambil dari kalender ketersediaan harian lebih dari 30.000 listing Airbnb dan listing villa dari agen properti di seluruh Bali. Tarif rata-rata justru naik tipis dari US$239 ke US$242 per malam."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Okupansi November per area: Uluwatu 57,7% (Oktober 70,0%), Pererenan 51,8%, Canggu 51,6%, Seminyak 49,5%, Kerobokan 46,5%, Sanur 45,4%, Pandawa 39,4%, Ubud 37,5%, Jimbaran 32,7%, Nusa Dua 27,6%.",
            "Tarif per malam tertinggi di Jimbaran (US$481) dan Pandawa (US$336); Uluwatu US$228.",
            "Pasar jual: 276 villa menurunkan harga penawaran, umumnya sekitar 10%, dan sekitar 110 menaikkannya. Sekitar 480 villa baru masuk pasar dan sekitar 390 listing ditarik.",
            "Sekitar 9.000 villa tercatat dijual dengan median harga penawaran US$299.000; 86% di antaranya leasehold.",
            "Perkiraan imbal hasil bersih median: Bingin 5,1%, Uluwatu 4,6%, Ungasan 4,2%, Canggu 3,8%, Ubud 3,3%, Jimbaran 2,2%, Nusa Dua 2,0% (model perhitungan diubah pada November)."
          ]
        },
        {
          "h": "Artinya bagi buyer dan investor"
        },
        {
          "p": "Menurut Bali Are Property, angka ini mengingatkan bahwa proyeksi sewa yang hanya memakai bulan ramai akan terlalu optimistis. Kawasan Bukit — Uluwatu, Bingin, dan Ungasan — tetap menunjukkan okupansi dan imbal hasil paling tahan di musim sepi. Bagi pembeli, banyaknya villa yang menurunkan harga membuka ruang negosiasi, terutama untuk villa leasehold dengan sisa masa sewa pendek. Ingat bahwa data ini berasal dari listing dan kalender Airbnb, bukan laporan keuangan villa, jadi minta riwayat pendapatan asli dari pemilik sebelum membeli."
        },
        {
          "note": "Informasi ini bukan nasihat investasi. Angka okupansi dan imbal hasil adalah perkiraan dari data listing, bukan jaminan pendapatan."
        }
      ]
    },
    "en": {
      "tag": "Villa market data",
      "title": "Bali villa occupancy falls to 42.9% in November 2026; Uluwatu still highest as 276 villas for sale cut prices",
      "summary": "Brixfox's monthly report shows Airbnb villa occupancy in Bali fell from 52.1% (October) to 42.9% (November 2026), while the average rate edged up to US$242. Uluwatu stayed on top at 57.7%.",
      "body": [
        {
          "p": "The wet season is showing in the villa rental market. Brixfox's monthly property market report, cited by The Bali Times on 15 December 2026, shows average villa occupancy in Bali fell 9.2 percentage points, from 52.1% in October to 42.9% in November 2026. The data comes from the daily availability calendars of more than 30,000 Airbnb listings and from villa listings by real estate agencies across Bali. The average nightly rate edged up from US$239 to US$242."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "November occupancy by area: Uluwatu 57.7% (October 70.0%), Pererenan 51.8%, Canggu 51.6%, Seminyak 49.5%, Kerobokan 46.5%, Sanur 45.4%, Pandawa 39.4%, Ubud 37.5%, Jimbaran 32.7%, Nusa Dua 27.6%.",
            "Highest nightly rates in Jimbaran (US$481) and Pandawa (US$336); Uluwatu US$228.",
            "Sales market: 276 villas cut their asking price, typically by about 10%, and about 110 raised it. About 480 new villas came to market and about 390 listings were withdrawn.",
            "About 9,000 villas are listed for sale with a median asking price of US$299,000; 86% of them are leasehold.",
            "Estimated median net yields: Bingin 5.1%, Uluwatu 4.6%, Ungasan 4.2%, Canggu 3.8%, Ubud 3.3%, Jimbaran 2.2%, Nusa Dua 2.0% (the calculation model changed in November)."
          ]
        },
        {
          "h": "What it means for buyers and investors"
        },
        {
          "p": "According to Bali Are Property, these figures are a reminder that rental projections based only on peak months will be too optimistic. The Bukit — Uluwatu, Bingin and Ungasan — still shows the most resilient occupancy and yields in the quiet season. For buyers, the number of villas cutting prices opens room for negotiation, especially for leasehold villas with a short remaining lease. This data comes from listings and Airbnb calendars, not villa accounts, so ask the owner for the actual income history before buying."
        },
        {
          "note": "This is not investment advice. Occupancy and yield figures are estimates from listing data, not guaranteed income."
        }
      ]
    },
    "ru": {
      "tag": "Данные рынка вилл",
      "title": "Загрузка вилл на Бали в ноябре 2026 года упала до 42,9%; Улувату по-прежнему лидер, 276 вилл на продаже подешевели",
      "summary": "Ежемесячный отчёт Brixfox: загрузка вилл на Airbnb на Бали снизилась с 52,1% (октябрь) до 42,9% (ноябрь 2026 года), а средний тариф немного вырос до 242 долларов США. Улувату остался на первом месте с 57,7%.",
      "body": [
        {
          "p": "Сезон дождей отразился на рынке аренды вилл. Ежемесячный отчёт о рынке недвижимости Brixfox, на который 15 декабря 2026 года сослалась The Bali Times, показывает, что средняя загрузка вилл на Бали снизилась на 9,2 процентного пункта — с 52,1% в октябре до 42,9% в ноябре 2026 года. Данные взяты из ежедневных календарей доступности более 30 000 объявлений Airbnb и из объявлений агентств недвижимости по всему Бали. Средний тариф за ночь при этом немного вырос — с 239 до 242 долларов США."
        },
        {
          "h": "Главное"
        },
        {
          "ul": [
            "Загрузка в ноябре по районам: Улувату 57,7% (в октябре 70,0%), Переренан 51,8%, Чангу 51,6%, Семиньяк 49,5%, Керобокан 46,5%, Санур 45,4%, Пандава 39,4%, Убуд 37,5%, Джимбаран 32,7%, Нуса-Дуа 27,6%.",
            "Самые высокие тарифы за ночь — в Джимбаране (481 долл.) и Пандаве (336 долл.); в Улувату — 228 долл.",
            "Рынок продаж: 276 вилл снизили цену предложения, обычно примерно на 10%, около 110 — повысили. Около 480 новых вилл вышли на рынок, около 390 объявлений сняты.",
            "На продаже около 9 000 вилл, медианная цена предложения — 299 000 долларов США; 86% из них — leasehold (долгосрочная аренда).",
            "Оценка медианной чистой доходности: Бингин 5,1%, Улувату 4,6%, Унгасан 4,2%, Чангу 3,8%, Убуд 3,3%, Джимбаран 2,2%, Нуса-Дуа 2,0% (в ноябре изменилась модель расчёта)."
          ]
        },
        {
          "h": "Что это значит для покупателей и инвесторов"
        },
        {
          "p": "По мнению Bali Are Property, эти цифры напоминают: прогноз аренды, построенный только на пиковых месяцах, будет слишком оптимистичным. Букит — Улувату, Бингин и Унгасан — по-прежнему показывает самую устойчивую загрузку и доходность в низкий сезон. Для покупателей большое число вилл со сниженной ценой открывает пространство для торга, особенно по виллам leasehold с коротким остатком срока аренды. Помните, что эти данные получены из объявлений и календарей Airbnb, а не из отчётности вилл, поэтому перед покупкой запросите у владельца фактическую историю доходов."
        },
        {
          "note": "Это не инвестиционный совет. Показатели загрузки и доходности — оценки по данным объявлений, а не гарантированный доход."
        }
      ]
    }
  },
  {
    "slug": "itdc-investasi-rp1-6-triliun-nusa-dua-paradisus-golf",
    "date": "2026-12-28",
    "ig": {
      "stat": "Rp1,6 T",
      "statL": "investasi swasta baru di The Nusa Dua (diumumkan ITDC, 22 Des 2026)",
      "h": "ITDC tarik Rp1,6 triliun investasi baru ke Nusa Dua",
      "pts": [
        "Renovasi Paradisus by Melia Bali: 492 kamar, ±Rp1 triliun",
        "Bali Golf and Racket Club ±Rp500 miliar, target rampung Juli 2027",
        "Lama tinggal rata-rata 3,2 hari (2025: 2,7 hari), target ±4 hari"
      ],
      "arti": "Modal besar masih mengalir ke Nusa Dua — sinyal positif bagi villa sewa di Benoa, Ungasan, dan Kutuh."
    },
    "sources": [
      {
        "t": "ANTARA Bali – ITDC berhasil tarik investasi baru senilai Rp1,6 triliun bangun kawasan Nusa Dua (22 Des 2026)",
        "u": "https://bali.antaranews.com/berita/422273/itdc-berhasil-tarik-investasi-baru-senilai-rp16-triliun-bangun-kawasan-nusa-dua"
      },
      {
        "t": "Periskop.id – Investasi Rp1,6 Triliun Masuk Nusa Dua, ITDC Bidik Turis Tinggal Lebih Lama (22 Des 2026)",
        "u": "https://periskop.id/investasi/20261222/investasi-itdc-nusa-dua-bali-1-6-triliun"
      },
      {
        "t": "Journal Arta – ITDC Tarik Investasi Swasta Rp1,6 Triliun di The Nusa Dua (23 Des 2026)",
        "u": "https://journalarta.com/news/2026/12/23/itdc-tarik-investasi-swasta-rp16-triliun-garap-tiga-proyek-di-the-nusa-dua/"
      }
    ],
    "id": {
      "tag": "Investasi & Hotel",
      "title": "ITDC tarik investasi swasta baru Rp1,6 triliun ke The Nusa Dua: renovasi Paradisus by Melia, klub golf & raket, dan resort bintang lima",
      "summary": "Saat kunjungan reses Komisi VII DPR RI pada 22 Desember 2026, ITDC mengumumkan investasi swasta baru sekitar Rp1,6 triliun untuk tiga proyek di The Nusa Dua, dengan target menaikkan lama tinggal wisatawan menjadi sekitar empat hari.",
      "body": [
        {
          "p": "PT Pengembangan Pariwisata Indonesia (ITDC), BUMN pengelola kawasan The Nusa Dua, mengumumkan masuknya investasi baru dari investor swasta senilai sekitar Rp1,6 triliun. Plt Direktur Utama ITDC Ahmad Fajar menyampaikannya saat kunjungan kerja reses Komisi VII DPR RI di Badung pada Selasa, 22 Desember 2026. \"Kami hadir untuk meningkatkan perekonomian daerah,\" ujarnya."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Paradisus by Melia Bali: renovasi 492 kamar dan pengembangan fasilitas, sekitar Rp1 triliun; sudah beroperasi.",
            "Bali Golf and Racket Club: sekitar Rp500 miliar, termasuk tujuh lapangan tenis berstandar internasional; ditargetkan rampung Juli 2027, lapangannya sudah dipakai untuk turnamen internasional.",
            "Resort/villa bintang lima: sekitar Rp115 miliar; beroperasi sejak Oktober 2026.",
            "Rata-rata lama tinggal di Nusa Dua kini 3,2 hari, naik dari 2,7 hari pada 2025; ITDC membidik sekitar empat hari.",
            "Kawasan seluas 280 hektare ini memiliki 22 hotel berbintang dan villa mewah dengan 5.482 kamar, serta 3,6 juta kunjungan hingga November 2026. Pasar asing terbesar: Australia, lalu Rusia, Tiongkok, India, dan Amerika Serikat."
          ]
        },
        {
          "h": "Artinya bagi buyer dan investor"
        },
        {
          "p": "Bagi Bali Are Property, investasi Rp1,6 triliun ini menunjukkan modal swasta masih percaya pada kawasan resort Nusa Dua, terutama untuk segmen premium, olahraga, dan keluarga. Wisatawan yang tinggal lebih lama dan fasilitas olahraga baru biasanya ikut menghidupkan permintaan akomodasi di sekitarnya, seperti Benoa, Tanjung Benoa, Ungasan, dan Kutuh. Meski begitu, villa sewa di luar kawasan resort tetap bersaing dengan 5.482 kamar hotel di dalamnya, jadi pilih lokasi dengan akses mudah ke Nusa Dua, izin usaha lengkap, dan konsep yang berbeda dari hotel."
        }
      ]
    },
    "en": {
      "tag": "Investment & hotels",
      "title": "ITDC brings Rp1.6 trillion of new private investment to The Nusa Dua: Paradisus by Melia renovation, golf & racket club and a five-star resort",
      "summary": "During a recess visit by House Commission VII on 22 December 2026, ITDC announced about Rp1.6 trillion of new private investment in three projects at The Nusa Dua, aiming to lift visitors' length of stay to about four days.",
      "body": [
        {
          "p": "PT Pengembangan Pariwisata Indonesia (ITDC), the state-owned operator of The Nusa Dua, announced new investment from private investors worth about Rp1.6 trillion. Acting President Director Ahmad Fajar said so during a recess working visit by Commission VII of the House of Representatives (DPR RI) in Badung on Tuesday, 22 December 2026. \"We are here to improve the regional economy,\" he said."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "Paradisus by Melia Bali: renovation of 492 rooms and facility development, about Rp1 trillion; already operating.",
            "Bali Golf and Racket Club: about Rp500 billion, including seven international-standard tennis courts; targeted for completion in July 2027, with the courts already used for an international tournament.",
            "Five-star resort/villa: about Rp115 billion; operating since October 2026.",
            "Average length of stay in Nusa Dua is now 3.2 days, up from 2.7 days in 2025; ITDC is targeting about four days.",
            "The 280-hectare area has 22 star-rated hotels and luxury villas with 5,482 rooms, and recorded 3.6 million visits up to November 2026. Largest foreign markets: Australia, followed by Russia, China, India and the United States."
          ]
        },
        {
          "h": "What it means for buyers and investors"
        },
        {
          "p": "For Bali Are Property, this Rp1.6 trillion investment shows that private capital still believes in the Nusa Dua resort area, especially for the premium, sport and family segments. Longer stays and new sports facilities usually also lift demand for accommodation nearby, such as Benoa, Tanjung Benoa, Ungasan and Kutuh. Even so, rental villas outside the resort area still compete with the 5,482 hotel rooms inside it, so choose a location with easy access to Nusa Dua, complete business permits and a concept that differs from a hotel."
        }
      ]
    },
    "ru": {
      "tag": "Инвестиции и отели",
      "title": "ITDC привлекла 1,6 трлн рупий новых частных инвестиций в The Nusa Dua: реновация Paradisus by Melia, гольф- и теннисный клуб и пятизвёздочный курорт",
      "summary": "Во время визита Комиссии VII парламента 22 декабря 2026 года ITDC объявила о новых частных инвестициях около 1,6 трлн рупий в три проекта в The Nusa Dua; цель — увеличить продолжительность пребывания туристов примерно до четырёх дней.",
      "body": [
        {
          "p": "PT Pengembangan Pariwisata Indonesia (ITDC), государственный оператор курортной зоны The Nusa Dua, объявила о новых инвестициях частных инвесторов на сумму около 1,6 трлн рупий. Об этом сообщил исполняющий обязанности президент-директора Ахмад Фаджар во время рабочего визита Комиссии VII парламента (DPR RI) в Бадунг во вторник, 22 декабря 2026 года. «Мы здесь, чтобы развивать экономику региона», — сказал он."
        },
        {
          "h": "Главное"
        },
        {
          "ul": [
            "Paradisus by Melia Bali: реновация 492 номеров и развитие инфраструктуры, около 1 трлн рупий; отель уже работает.",
            "Bali Golf and Racket Club: около 500 млрд рупий, включая семь теннисных кортов международного стандарта; завершение запланировано на июль 2027 года, корты уже принимали международный турнир.",
            "Пятизвёздочный курорт/виллы: около 115 млрд рупий; работает с октября 2026 года.",
            "Средняя продолжительность пребывания в Нуса-Дуа сейчас 3,2 дня против 2,7 дня в 2025 году; ITDC стремится примерно к четырём дням.",
            "На территории 280 га работают 22 звёздных отеля и люксовые виллы на 5 482 номера; до ноября 2026 года зафиксировано 3,6 млн посещений. Крупнейшие иностранные рынки: Австралия, затем Россия, Китай, Индия и США."
          ]
        },
        {
          "h": "Что это значит для покупателей и инвесторов"
        },
        {
          "p": "Для Bali Are Property инвестиции в 1,6 трлн рупий показывают, что частный капитал по-прежнему верит в курортную зону Нуса-Дуа, особенно в премиальный, спортивный и семейный сегменты. Более длительное пребывание и новые спортивные объекты обычно поддерживают спрос и на жильё поблизости — в Беноа, Танджунг-Беноа, Унгасане и Кутухе. Тем не менее арендные виллы за пределами курортной зоны конкурируют с 5 482 гостиничными номерами внутри неё, поэтому выбирайте локацию с удобным доступом к Нуса-Дуа, полным пакетом разрешений и концепцией, отличной от отеля."
        }
      ]
    }
  },
  {
    "slug": "jalan-lingkar-selatan-badung-1-15-km-rampung-tender-2027",
    "date": "2026-12-28",
    "ig": {
      "stat": "1,15 km",
      "statL": "ruas Jalan Lingkar Selatan Badung yang rampung jelang Nataru 2026",
      "h": "Jalan Lingkar Selatan: ruas Balangan–Jimbaran digarap 2027",
      "pts": [
        "Rampung: Pecatu–Melasti ±800 m & Pasar Desa Adat–Raya Uluwatu ±350 m",
        "Pengadaan mulai Januari 2027, pemenang tender ditargetkan Maret 2027",
        "2027: Pecatu–Pura Kulat–Labuan Sait, Pedati–Balangan–Jimbaran"
      ],
      "arti": "Akses baru di Bukit bisa mengubah nilai tanah — cek posisi trase JLS sebelum membeli lahan."
    },
    "sources": [
      {
        "t": "Bali Post – Jelang Nataru Baru 1,15 Km Jalan Lingkar Selatan Badung Rampung, Ada Dua Trase (9 Des 2026)",
        "u": "https://www.balipost.com/news/2026/12/09/603572/Jelang-Nataru-Baru-1,15-Km...html"
      },
      {
        "t": "Radar Bali – Bupati Adi Arnawa Kebut Progres Pembangunan Jalan Lingkar Selatan, PUPR Badung Sosialisasi Ruas Jalan Pedati–Pantai Balangan–Jimbaran (22 Jan 2026)",
        "u": "https://radarbali.jawapos.com/badung/amp/707099853/bupati-adi-arnawa-kebut-progres-pembangunan-jalan-lingkar-selatan-pupr-badung-sosialisasi-ruas-jalan-pedatipantai-balanganjimbaran?page=2"
      }
    ],
    "id": {
      "tag": "Infrastruktur",
      "title": "Jalan Lingkar Selatan Badung: baru 1,15 km rampung jelang Nataru, ruas Pura Kulat hingga Balangan–Jimbaran ditender 2027",
      "summary": "Dinas PUPR Badung menyebut sekitar 1,15 km Jalan Lingkar Selatan (JLS) di Pecatu sudah bisa dipakai jelang Nataru 2026. Pembayaran ganti rugi lahan ditargetkan tuntas 24 Desember 2026, dan ruas berikutnya hingga Jimbaran ditender mulai Januari 2027.",
      "body": [
        {
          "p": "Pembangunan Jalan Lingkar Selatan (JLS) di Kuta Selatan bergerak bertahap. Kepala Bidang Bina Marga Dinas PUPR Badung I Putu Teddy Widnyana Putra, Selasa (8/12/2026), menyampaikan bahwa sekitar 1,15 km ruas JLS sudah rampung dan siap dipakai masyarakat jelang Natal dan Tahun Baru, meski proyek secara keseluruhan belum selesai."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Ruas yang rampung: Pecatu–Melasti sekitar 800 m dan Pasar Desa Adat–Jalan Raya Uluwatu sekitar 350 m. Ruas Subak Sari–Banjar Semer di Kuta Utara juga sudah bisa dilalui.",
            "Kendala di lapangan: perataan lahan dan pemotongan tebing setinggi hingga sekitar 20 meter.",
            "Pembayaran ganti rugi lahan kepada pemilik ditargetkan tuntas 24 Desember 2026.",
            "Pengadaan barang dan jasa direncanakan mulai Januari 2027, pemenang tender ditargetkan sekitar Maret 2027, dan konstruksi ditargetkan selesai pada 2027.",
            "Ruas yang direncanakan pada 2027: Pecatu–Pura Kulat, Pura Kulat–Labuan Sait, Pedati–Pantai Balangan, Pantai Balangan–Jimbaran Hijau, dan Jimbaran Hijau–Jimbaran.",
            "Menurut PUPR Badung pada Januari 2026, trase akhir Pedati–Balangan–Jimbaran sekitar 12 km dan sebagian besar lahannya milik Bali Pecatu Graha dan Jimbaran Hijau."
          ]
        },
        {
          "h": "Artinya bagi buyer dan pemilik lahan"
        },
        {
          "p": "Bagi Bali Are Property, JLS adalah salah satu proyek paling berpengaruh bagi harga tanah di Bukit karena membuka jalur alternatif antara Pecatu, Balangan, dan Jimbaran di luar jalan utama yang selama ini macet. Tanah yang dekat dengan akses jalan baru biasanya lebih diminati, tetapi tanah yang terkena trase bisa dibebaskan. Sebelum membeli lahan di Pecatu, Ungasan, Balangan, atau Jimbaran, cek posisi tanah terhadap rencana trase di Dinas PUPR Badung atau peta RDTR, dan jangan membayar premi tinggi untuk ruas yang konstruksinya baru dimulai 2027."
        }
      ]
    },
    "en": {
      "tag": "Infrastructure",
      "title": "Badung's South Ring Road: only 1.15 km finished before the holidays, Pura Kulat to Balangan–Jimbaran sections go to tender in 2027",
      "summary": "Badung's Public Works Office says about 1.15 km of the South Ring Road (JLS) in Pecatu is usable ahead of the 2026 year-end holidays. Land compensation is targeted to be paid by 24 December 2026, and the next sections through to Jimbaran go to tender from January 2027.",
      "body": [
        {
          "p": "Construction of the South Ring Road (Jalan Lingkar Selatan, JLS) in South Kuta is moving in stages. The head of the Highways Division at Badung's Public Works and Spatial Planning Office (PUPR), I Putu Teddy Widnyana Putra, said on Tuesday (8/12/2026) that about 1.15 km of the JLS is finished and ready for public use ahead of Christmas and New Year, although the project as a whole is not yet complete."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "Finished sections: Pecatu–Melasti about 800 m and Pasar Desa Adat–Jalan Raya Uluwatu about 350 m. The Subak Sari–Banjar Semer section in North Kuta is also usable.",
            "On-site challenges: land levelling and cutting through cliffs up to about 20 metres high.",
            "Compensation payments to landowners are targeted to be completed by 24 December 2026.",
            "Procurement of goods and services is planned to start in January 2027, the tender winner is targeted around March 2027, and construction is targeted for completion in 2027.",
            "Sections planned for 2027: Pecatu–Pura Kulat, Pura Kulat–Labuan Sait, Pedati–Pantai Balangan, Pantai Balangan–Jimbaran Hijau and Jimbaran Hijau–Jimbaran.",
            "According to Badung PUPR in January 2026, the final Pedati–Balangan–Jimbaran alignment is about 12 km, and most of its land belongs to Bali Pecatu Graha and Jimbaran Hijau."
          ]
        },
        {
          "h": "What it means for buyers and landowners"
        },
        {
          "p": "For Bali Are Property, the JLS is one of the most influential projects for land prices on the Bukit, because it opens an alternative route between Pecatu, Balangan and Jimbaran away from the congested main roads. Land close to new road access is usually more sought after, but land on the alignment itself may be acquired. Before buying land in Pecatu, Ungasan, Balangan or Jimbaran, check the plot's position against the planned alignment with Badung PUPR or the RDTR map, and don't pay a high premium for sections whose construction only starts in 2027."
        }
      ]
    },
    "ru": {
      "tag": "Инфраструктура",
      "title": "Южная кольцевая дорога Бадунга: к праздникам готово лишь 1,15 км, участки от Пура-Кулат до Балангана–Джимбарана выйдут на тендер в 2027 году",
      "summary": "Управление общественных работ Бадунга сообщает, что около 1,15 км Южной кольцевой дороги (JLS) в Печату открыто перед праздниками конца 2026 года. Компенсации за землю планируется выплатить до 24 декабря 2026 года, а следующие участки до Джимбарана выйдут на тендер с января 2027 года.",
      "body": [
        {
          "p": "Строительство Южной кольцевой дороги (Jalan Lingkar Selatan, JLS) в Южной Куте идёт поэтапно. Глава отдела автодорог Управления общественных работ и пространственного планирования (PUPR) Бадунга И Путу Тедди Видньяна Путра во вторник (8/12/2026) сообщил, что около 1,15 км JLS завершено и готово к использованию перед Рождеством и Новым годом, хотя проект в целом ещё не закончен."
        },
        {
          "h": "Главное"
        },
        {
          "ul": [
            "Готовые участки: Печату–Меласти около 800 м и Пасар-Деса-Адат–Джалан-Рая-Улувату около 350 м. Участок Субак-Сари–Банджар-Семер в Северной Куте также открыт.",
            "Сложности на месте: выравнивание земли и срезка скал высотой до примерно 20 метров.",
            "Выплаты компенсаций владельцам земли планируется завершить до 24 декабря 2026 года.",
            "Закупки товаров и услуг планируется начать в январе 2027 года, победителя тендера — определить примерно в марте 2027 года, строительство — завершить в 2027 году.",
            "Участки на 2027 год: Печату–Пура-Кулат, Пура-Кулат–Лабуан-Саит, Педати–пляж Баланган, пляж Баланган–Джимбаран-Хиджау и Джимбаран-Хиджау–Джимбаран.",
            "По данным PUPR Бадунга на январь 2026 года, итоговая трасса Педати–Баланган–Джимбаран составляет около 12 км, а большая часть земли под ней принадлежит Bali Pecatu Graha и Jimbaran Hijau."
          ]
        },
        {
          "h": "Что это значит для покупателей и владельцев земли"
        },
        {
          "p": "Для Bali Are Property JLS — один из самых значимых проектов для цен на землю на Буките: он открывает альтернативный путь между Печату, Баланганом и Джимбараном в обход перегруженных основных дорог. Участки рядом с новым дорожным доступом обычно пользуются большим спросом, но земля непосредственно на трассе может быть изъята. Перед покупкой земли в Печату, Унгасане, Балангане или Джимбаране проверьте положение участка относительно планируемой трассы в PUPR Бадунга или по карте RDTR и не переплачивайте за участки, строительство которых начнётся лишь в 2027 году."
        }
      ]
    }
  },
  {
    "slug": "wisman-bali-november-2026-naik-0-99-persen-delapan-pasar-turun",
    "date": "2026-12-28",
    "ig": {
      "stat": "501.775",
      "statL": "wisman ke Bali November 2026, naik 0,99% dari November 2025",
      "h": "Wisman November naik tipis, Australia & Rusia melonjak",
      "pts": [
        "Australia 146.571 (+17,68%), Rusia 22.176 (+29,48%)",
        "Korea Selatan −27,91%; 8 dari 10 pasar terbesar masih turun",
        "Okupansi hotel bintang Jan–Okt 2026 61,52% (2025: 60,62%)"
      ],
      "arti": "Tamu Australia & Rusia sedang kuat — sesuaikan konsep dan pemasaran villa sewa dengan profil mereka."
    },
    "sources": [
      {
        "t": "Indonesia Expat – Bali Records Modest 0.99% Growth in International Tourist Arrivals in November 2026 (16 Des 2026)",
        "u": "https://indonesiaexpat.id/news/bali-records-modest-0-99-growth-in-international-tourist-arrivals-in-november-2026/"
      },
      {
        "t": "Bali Post – Bantah Bali Sepi Wisatawan, Koster Ungkap Jumlah Kunjungan Harian hingga Kenaikan PHR (19 Des 2026)",
        "u": "https://www.balipost.com/news/2026/12/19/606610/Bantah-Bali-Sepi-Wisatawan,Koster...html"
      },
      {
        "t": "Bali Post – Okupansi Hotel di Bali Diprediksi 80-90 Persen Saat Nataru, Badung Masih Jadi Favorit (23 Des 2026)",
        "u": "https://www.balipost.com/news/2026/12/23/607880/Okupansi-Hotel-di-Bali-Diprediksi...html"
      }
    ],
    "id": {
      "tag": "Pariwisata",
      "title": "Wisman ke Bali November 2026 naik tipis 0,99%; Australia dan Rusia melonjak, delapan dari sepuluh pasar utama masih turun",
      "summary": "Bali Tourism Board mencatat 501.775 wisman pada November 2026. Gubernur Koster menyebut PHR hingga November naik sekitar Rp700 miliar, sementara Dispar Bali memproyeksikan okupansi hotel 80–90% saat Nataru.",
      "body": [
        {
          "p": "Kedatangan wisatawan mancanegara ke Bali pada November 2026 tercatat 501.775 orang, naik 0,99% dari 496.847 orang pada November 2025, menurut data Bali Tourism Board (BTB) yang diberitakan Indonesia Expat. Ketua BTB Ida Bagus Agung Partha Adnyana menyebut delapan dari sepuluh negara asal terbesar masih turun dibanding tahun lalu, sehingga perlu diversifikasi pasar."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Australia 146.571 wisman (29,21% dari total), naik 17,68%; Rusia 22.176, naik 29,48%.",
            "Penurunan terdalam dari Korea Selatan (18.754, turun 27,91%), disusul Malaysia (−16,42%), Prancis (−9,45%), Singapura (−9,14%), Amerika Serikat (−8,34%), India (−7,09%), Inggris (−5,53%), dan Tiongkok (−2,25%).",
            "Gubernur Wayan Koster (19/12) membantah isu Bali sepi: kedatangan lewat Bandara Ngurah Rai disebut 19.000–24.000 orang per hari, proyeksi 7,1–7,2 juta kunjungan wisman pada 2026, dan PHR hingga November naik sekitar Rp700 miliar dibanding tahun lalu.",
            "Data Dinas Pariwisata Bali (23/12): total kunjungan Januari–November 2026 sebanyak 15.708.745 (6.423.207 wisman, 9.285.538 wisnus); okupansi hotel bintang rata-rata Januari–Oktober 61,52% (2025: 60,62%).",
            "Dispar memproyeksikan okupansi hotel 80–90% saat Nataru di Kuta, Legian, Canggu, Nusa Dua, dan Sanur."
          ]
        },
        {
          "h": "Artinya bagi pemilik villa dan investor"
        },
        {
          "p": "Menurut Bali Are Property, pertumbuhan yang tipis tetapi stabil menunjukkan pasar Bali tidak sedang anjlok, namun komposisinya bergeser. Australia kini hampir sepertiga wisman, dan Rusia tumbuh paling cepat — dua pasar yang banyak memilih villa sewa di Kuta Selatan, Canggu, dan Seminyak. Pemilik villa sebaiknya tidak bergantung pada satu negara asal: atur harga, foto, dan deskripsi iklan dalam beberapa bahasa. Bagi calon investor, hitung proyeksi okupansi dengan rata-rata tahunan sekitar 60%, bukan angka puncak Nataru."
        }
      ]
    },
    "en": {
      "tag": "Tourism",
      "title": "Foreign arrivals to Bali up a slim 0.99% in November 2026; Australia and Russia surge while eight of ten key markets still decline",
      "summary": "The Bali Tourism Board recorded 501,775 foreign tourists in November 2026. Governor Koster said hotel and restaurant tax (PHR) to November rose by about Rp700 billion, while the Bali Tourism Office projects 80–90% hotel occupancy over the holidays.",
      "body": [
        {
          "p": "Foreign tourist arrivals in Bali in November 2026 totalled 501,775, up 0.99% from 496,847 in November 2025, according to Bali Tourism Board (BTB) data reported by Indonesia Expat. BTB chairman Ida Bagus Agung Partha Adnyana said eight of the ten largest source countries are still down on last year, so market diversification is needed."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "Australia 146,571 visitors (29.21% of the total), up 17.68%; Russia 22,176, up 29.48%.",
            "The steepest fall came from South Korea (18,754, down 27.91%), followed by Malaysia (−16.42%), France (−9.45%), Singapore (−9.14%), the United States (−8.34%), India (−7.09%), the United Kingdom (−5.53%) and China (−2.25%).",
            "Governor Wayan Koster (19/12) denied claims that Bali is quiet: arrivals through Ngurah Rai Airport are said to be 19,000–24,000 people a day, foreign visits are projected at 7.1–7.2 million for 2026, and PHR to November is up about Rp700 billion on last year.",
            "Bali Tourism Office data (23/12): total visits January–November 2026 were 15,708,745 (6,423,207 foreign, 9,285,538 domestic); average star-hotel occupancy January–October was 61.52% (2025: 60.62%).",
            "The office projects 80–90% hotel occupancy over Christmas and New Year in Kuta, Legian, Canggu, Nusa Dua and Sanur."
          ]
        },
        {
          "h": "What it means for villa owners and investors"
        },
        {
          "p": "According to Bali Are Property, slim but steady growth shows Bali's market is not collapsing, but its mix is shifting. Australia now makes up almost a third of foreign arrivals and Russia is growing fastest — two markets that often choose rental villas in South Kuta, Canggu and Seminyak. Villa owners should not depend on a single source country: set prices, photos and listing descriptions in several languages. Prospective investors should base occupancy projections on an annual average of about 60%, not on holiday-peak figures."
        }
      ]
    },
    "ru": {
      "tag": "Туризм",
      "title": "Иностранных туристов на Бали в ноябре 2026 года стало больше лишь на 0,99%; Австралия и Россия растут, восемь из десяти ключевых рынков всё ещё падают",
      "summary": "Bali Tourism Board зафиксировал 501 775 иностранных туристов в ноябре 2026 года. Губернатор Костер сообщил, что налог с отелей и ресторанов (PHR) до ноября вырос примерно на 700 млрд рупий, а Управление туризма Бали прогнозирует загрузку отелей 80–90% в праздники.",
      "body": [
        {
          "p": "В ноябре 2026 года Бали посетили 501 775 иностранных туристов — на 0,99% больше, чем в ноябре 2025 года (496 847), по данным Bali Tourism Board (BTB), которые привёл Indonesia Expat. Председатель BTB Ида Багус Агунг Партха Аднйана отметил, что восемь из десяти крупнейших стран-источников всё ещё показывают снижение к прошлому году, поэтому нужна диверсификация рынков."
        },
        {
          "h": "Главное"
        },
        {
          "ul": [
            "Австралия — 146 571 турист (29,21% от общего числа), рост на 17,68%; Россия — 22 176, рост на 29,48%.",
            "Сильнее всего упала Южная Корея (18 754, минус 27,91%), затем Малайзия (−16,42%), Франция (−9,45%), Сингапур (−9,14%), США (−8,34%), Индия (−7,09%), Великобритания (−5,53%) и Китай (−2,25%).",
            "Губернатор Ваян Костер (19/12) опроверг слухи о том, что Бали опустел: через аэропорт Нгурах-Рай, по его словам, прибывает 19 000–24 000 человек в день, прогноз на 2026 год — 7,1–7,2 млн посещений иностранцами, а PHR до ноября вырос примерно на 700 млрд рупий к прошлому году.",
            "Данные Управления туризма Бали (23/12): всего посещений за январь–ноябрь 2026 года — 15 708 745 (6 423 207 иностранных, 9 285 538 внутренних); средняя загрузка звёздных отелей за январь–октябрь — 61,52% (2025: 60,62%).",
            "Управление прогнозирует загрузку отелей 80–90% на Рождество и Новый год в Куте, Легиане, Чангу, Нуса-Дуа и Сануре."
          ]
        },
        {
          "h": "Что это значит для владельцев вилл и инвесторов"
        },
        {
          "p": "По мнению Bali Are Property, небольшой, но стабильный рост показывает, что рынок Бали не обваливается, однако его структура меняется. Австралия даёт уже почти треть иностранных туристов, а Россия растёт быстрее всех — оба рынка часто выбирают арендные виллы в Южной Куте, Чангу и Семиньяке. Владельцам вилл не стоит зависеть от одной страны: публикуйте цены, фото и описания объявлений на нескольких языках. Потенциальным инвесторам лучше строить прогноз загрузки на среднегодовом уровне около 60%, а не на пиковых праздничных цифрах."
        }
      ]
    }
  },
  {
    "slug": "trem-bandara-canggu-target-operasi-2030-konstruksi-juli-2027",
    "date": "2026-12-28",
    "ig": {
      "stat": "13,1 km",
      "statL": "trem baterai Bandara Ngurah Rai–Legian–Seminyak–Canggu",
      "h": "Trem bandara–Canggu: konstruksi Juli 2027, operasi 2030",
      "pts": [
        "Fase 1A bandara–Legian 6,6 km; fase 1B ke Seminyak–Canggu 6,5 km",
        "Waktu tempuh bandara–Canggu 40–43 menit, rata-rata ±40 km/jam",
        "Tiap trem ±50 m, hingga 225 penumpang, tanpa kabel atas"
      ],
      "arti": "Manfaat trem baru terasa sekitar 2030 — jangan bayar premi harga hari ini hanya karena 'dekat halte'."
    },
    "sources": [
      {
        "t": "Investortrust – Trem Bali Ditargetkan Beroperasi 2030, Bandara Ngurah Rai-Canggu Cuma 43 Menit (21 Des 2026)",
        "u": "https://investortrust.id/business/126296/trem-bali-ditargetkan-beroperasi-2030-bandara-ngurah-rai-canggu-cuma-43-menit"
      }
    ],
    "id": {
      "tag": "Infrastruktur",
      "title": "Trem Bandara Ngurah Rai–Canggu sepanjang 13,1 km ditargetkan beroperasi kuartal I 2030, konstruksi dimulai Juli 2027",
      "summary": "Pemerintah memperbarui jadwal trem listrik berbasis baterai dari Bandara Ngurah Rai lewat Legian dan Seminyak ke Canggu: konstruksi ditargetkan mulai Juli 2027 dan operasi pada kuartal I 2030, dengan waktu tempuh 40–43 menit.",
      "body": [
        {
          "p": "Rencana trem Bali kembali diperbarui. Menurut Investortrust (21 Desember 2026), trem yang menghubungkan Bandara I Gusti Ngurah Rai dengan Canggu melalui Legian dan Seminyak kini direncanakan sepanjang 13,1 km, dengan konstruksi ditargetkan mulai Juli 2027 dan operasi pada kuartal I 2030. Sebelumnya, pada November 2026, proyek ini disebut sepanjang sekitar 12 km dengan groundbreaking ditargetkan Maret 2027."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Fase 1A: bandara–Legian 6,6 km. Fase 1B: lanjutan ke Seminyak dan Canggu 6,5 km.",
            "Waktu tempuh bandara–Canggu 40–43 menit dengan kecepatan rata-rata sekitar 40 km/jam.",
            "Trem bertenaga baterai sehingga tanpa kabel listrik di atas; panjang tiap rangkaian sekitar 50 m dengan kapasitas hingga 225 penumpang. Jalurnya berdampingan dengan area pejalan kaki selebar sekitar 3,5 m.",
            "Kepala BP BUMN sekaligus COO Danantara Dony Oskaria menyebut proyek ini prioritas Presiden Prabowo dan harus memakai teknologi terbaik di dunia.",
            "Direktur Utama KAI Bobby Rasyidin menegaskan, \"Trem ini bukan kereta.\""
          ]
        },
        {
          "h": "Artinya bagi buyer dan investor"
        },
        {
          "p": "Bagi Bali Are Property, trem ini berpotensi memperbaiki akses ke koridor Kuta–Legian–Seminyak–Canggu yang padat, terutama bagi tamu villa yang datang dari bandara. Namun jadwalnya sudah bergeser, dan manfaatnya baru akan terasa paling cepat 2030. Bagi pembeli properti di Seminyak, Petitenget, Berawa, atau Canggu, nilai \"dekat jalur trem\" sebaiknya dianggap bonus jangka panjang, bukan alasan membayar harga jauh di atas pasar hari ini. Pantau penetapan lokasi halte dan trase final sebelum menghitung dampaknya pada harga."
        }
      ]
    },
    "en": {
      "tag": "Infrastructure",
      "title": "13.1 km Ngurah Rai Airport–Canggu tram targeted to open in Q1 2030, with construction starting July 2027",
      "summary": "The government has updated the schedule for the battery-powered tram from Ngurah Rai Airport via Legian and Seminyak to Canggu: construction is targeted to start in July 2027 and operation in Q1 2030, with a 40–43 minute journey.",
      "body": [
        {
          "p": "Bali's tram plan has been updated again. According to Investortrust (21 December 2026), the tram linking I Gusti Ngurah Rai Airport with Canggu via Legian and Seminyak is now planned at 13.1 km, with construction targeted to start in July 2027 and operation in Q1 2030. Earlier, in November 2026, the project was described as about 12 km long with groundbreaking targeted for March 2027."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "Phase 1A: airport–Legian, 6.6 km. Phase 1B: onward to Seminyak and Canggu, 6.5 km.",
            "Airport–Canggu journey time of 40–43 minutes at an average speed of about 40 km/h.",
            "The tram is battery-powered, so there are no overhead wires; each set is about 50 m long and carries up to 225 passengers. The track runs alongside a pedestrian area about 3.5 m wide.",
            "Dony Oskaria, head of BP BUMN and COO of Danantara, said the project is a priority of President Prabowo and must use the best technology in the world.",
            "KAI President Director Bobby Rasyidin stressed: \"This tram is not a train.\""
          ]
        },
        {
          "h": "What it means for buyers and investors"
        },
        {
          "p": "For Bali Are Property, the tram could improve access to the congested Kuta–Legian–Seminyak–Canggu corridor, especially for villa guests arriving from the airport. But the schedule has already slipped, and the benefits will be felt in 2030 at the earliest. For buyers in Seminyak, Petitenget, Berawa or Canggu, being \"close to the tram line\" is best treated as a long-term bonus, not a reason to pay well above today's market price. Watch for the official stop locations and final alignment before estimating any effect on prices."
        }
      ]
    },
    "ru": {
      "tag": "Инфраструктура",
      "title": "Трамвай аэропорт Нгурах-Рай–Чангу длиной 13,1 км планируют запустить в I квартале 2030 года, строительство — с июля 2027 года",
      "summary": "Правительство обновило график аккумуляторного трамвая от аэропорта Нгурах-Рай через Легиан и Семиньяк до Чангу: начало строительства — июль 2027 года, запуск — I квартал 2030 года, время в пути — 40–43 минуты.",
      "body": [
        {
          "p": "План трамвая на Бали снова обновлён. По данным Investortrust (21 декабря 2026 года), трамвай, который соединит аэропорт И Густи Нгурах-Рай с Чангу через Легиан и Семиньяк, теперь планируется длиной 13,1 км; начало строительства намечено на июль 2027 года, запуск — на I квартал 2030 года. Ранее, в ноябре 2026 года, проект описывали как линию около 12 км с закладкой в марте 2027 года."
        },
        {
          "h": "Главное"
        },
        {
          "ul": [
            "Этап 1A: аэропорт–Легиан, 6,6 км. Этап 1B: продолжение до Семиньяка и Чангу, 6,5 км.",
            "Время в пути аэропорт–Чангу — 40–43 минуты при средней скорости около 40 км/ч.",
            "Трамвай работает на аккумуляторах, поэтому контактной сети не будет; длина каждого состава — около 50 м, вместимость — до 225 пассажиров. Путь пройдёт рядом с пешеходной зоной шириной около 3,5 м.",
            "Глава BP BUMN и COO Danantara Дони Оскариа заявил, что проект — приоритет президента Прабово и должен использовать лучшие в мире технологии.",
            "Президент-директор KAI Бобби Расидин подчеркнул: «Этот трамвай — не поезд»."
          ]
        },
        {
          "h": "Что это значит для покупателей и инвесторов"
        },
        {
          "p": "Для Bali Are Property трамвай может улучшить доступ к перегруженному коридору Кута–Легиан–Семиньяк–Чангу, особенно для гостей вилл, прибывающих из аэропорта. Но сроки уже сдвинулись, и эффект проявится не раньше 2030 года. Покупателям в Семиньяке, Петитенгете, Берава или Чангу лучше считать близость к трамвайной линии долгосрочным бонусом, а не причиной платить заметно выше сегодняшнего рынка. Дождитесь утверждения мест остановок и окончательной трассы, прежде чем оценивать влияние на цены."
        }
      ]
    }
  },
  {
    "slug": "buva-rights-issue-rampung-alila-villas-uluwatu-tarif-rp12-juta",
    "date": "2026-12-21",
    "ig": {
      "stat": "Rp12,2 jt",
      "statL": "tarif rata-rata per malam Alila Villas Uluwatu (hingga kuartal III 2026)",
      "h": "BUVA kantongi Rp1,54 T, tarif villa Uluwatu naik 10%",
      "pts": [
        "Okupansi Alila Villas Uluwatu 65,65% hingga kuartal III 2026",
        "Laba usaha BUVA Rp76,47 miliar, naik 26,53%",
        "±73% dana rights issue untuk lahan & proyek, termasuk Uluwatu"
      ],
      "arti": "Tarif villa mewah di Uluwatu terus naik — sinyal permintaan segmen premium di Bukit masih kuat."
    },
    "sources": [
      {
        "t": "Suara.com – Usai Right Issue, Emiten BUVA Catat Laba Usaha Naik 26,53% (16 Des 2026)",
        "u": "https://www.suara.com/bisnis/2026/12/16/191609/usai-right-issue-emiten-buva-catat-laba-usaha-naik-2653"
      },
      {
        "t": "Journal Arta – Fokus Buva Setelah Kantongi Dana Rights Issue Gede Rp1,54 T (18 Des 2026)",
        "u": "https://journalarta.com/news/2026/12/18/buva-siapkan-ekspansi-setelah-rights-issue-rp154-triliun/"
      }
    ],
    "id": {
      "tag": "Emiten & Hotel",
      "title": "BUVA rampungkan rights issue Rp1,54 triliun; tarif rata-rata Alila Villas Uluwatu tembus Rp12,21 juta per malam",
      "summary": "Dalam paparan publik 16 Desember 2026, PT Bukit Uluwatu Villa Tbk (BUVA) melaporkan dana rights issue sekitar Rp1,54 triliun telah terhimpun, laba usaha naik 26,53%, dan tarif rata-rata Alila Villas Uluwatu naik 10,22%.",
      "body": [
        {
          "p": "PT Bukit Uluwatu Villa Tbk (BUVA), pemilik jaringan resort Alila di Bali, menggelar paparan publik tahunan pada Rabu, 16 Desember 2026. Perusahaan menyatakan penambahan modal dengan HMETD (rights issue) II telah menghimpun sekitar Rp1,54 triliun dari 6.154.263.660 saham baru seharga Rp250 per saham. Aksi ini disetujui RUPSLB 26 Februari 2026 dan mendapat pernyataan efektif OJK pada 5 Oktober 2026."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Sekitar 73% dana untuk ekspansi lahan dan proyek (pengembangan kawasan Uluwatu, renovasi Alila Ubud, kawasan terpadu Lagoi di Bintan), sekitar 27% untuk pelunasan utang, termasuk pelunasan dipercepat seluruh pokok pinjaman Bank Mandiri Rp417,8 miliar pada 20 November 2026.",
            "Hingga 30 September 2026, pendapatan naik 9,37% menjadi Rp315,75 miliar dan laba usaha naik 26,53% menjadi Rp76,47 miliar; margin EBITDA 35,1% (sebelumnya 32,4%).",
            "Laba periode berjalan Rp40,90 miliar, turun dari Rp109,07 miliar karena tahun lalu ada bagian laba Rp78,35 miliar dari penjualan aset di Labuan Bajo.",
            "Alila Villas Uluwatu: okupansi 65,65% dengan tarif rata-rata naik 10,22% menjadi sekitar Rp12,21 juta per malam. Alila Ubud 72,08%, Alila Manggis 46,03%."
          ]
        },
        {
          "h": "Artinya bagi buyer dan investor"
        },
        {
          "p": "Dari sudut pandang Bali Are Property, angka Alila Villas Uluwatu adalah tolok ukur yang jarang dipublikasikan: tarif rata-rata di atas Rp12 juta per malam dan masih naik dua digit. Bersama rencana pengembangan kawasan Uluwatu oleh emiten yang neraca utangnya kini ringan (rasio liabilitas terhadap ekuitas 25,5%), ini menunjukkan modal institusi masih percaya pada segmen mewah di Bukit. Bagi investor villa, angka ini sebaiknya dibaca sebagai batas atas segmen resort bermerek — proyeksi villa pribadi tetap perlu dihitung dengan okupansi dan tarif yang lebih konservatif."
        },
        {
          "note": "Informasi ini bukan rekomendasi membeli atau menjual saham maupun nasihat investasi."
        }
      ]
    },
    "en": {
      "tag": "Listed companies & hotels",
      "title": "BUVA completes Rp1.54 trillion rights issue; Alila Villas Uluwatu average rate tops Rp12.21 million a night",
      "summary": "At its 16 December 2026 public expose, PT Bukit Uluwatu Villa Tbk (BUVA) reported about Rp1.54 trillion raised in its rights issue, operating profit up 26.53% and the average rate at Alila Villas Uluwatu up 10.22%.",
      "body": [
        {
          "p": "PT Bukit Uluwatu Villa Tbk (BUVA), owner of the Alila resorts in Bali, held its annual public expose on Wednesday, 16 December 2026. The company said its second rights issue raised about Rp1.54 trillion from 6,154,263,660 new shares priced at Rp250 each. The issue was approved by an EGM on 26 February 2026 and declared effective by the OJK on 5 October 2026."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "About 73% of the proceeds go to land and project expansion (Uluwatu area development, the Alila Ubud renovation and the Lagoi integrated area in Bintan) and about 27% to debt repayment, including early repayment of the full Rp417.8 billion Bank Mandiri loan principal on 20 November 2026.",
            "In the period to 30 September 2026, revenue rose 9.37% to Rp315.75 billion and operating profit rose 26.53% to Rp76.47 billion; EBITDA margin was 35.1% (previously 32.4%).",
            "Profit for the period was Rp40.90 billion, down from Rp109.07 billion, because last year included a Rp78.35 billion share of gains from an asset sale in Labuan Bajo.",
            "Alila Villas Uluwatu: 65.65% occupancy, with the average daily rate up 10.22% to about Rp12.21 million a night. Alila Ubud 72.08%, Alila Manggis 46.03%."
          ]
        },
        {
          "h": "What it means for buyers and investors"
        },
        {
          "p": "From Bali Are Property's perspective, the Alila Villas Uluwatu figures are a rarely published benchmark: an average rate above Rp12 million a night, still rising by double digits. Together with plans to develop the Uluwatu area by a listed company whose debt is now light (liabilities-to-equity ratio of 25.5%), this shows institutional capital still believes in the luxury segment on the Bukit. Villa investors should read these numbers as the ceiling of the branded-resort segment — projections for a private villa should still use more conservative occupancy and rates."
        },
        {
          "note": "This is not a recommendation to buy or sell shares, nor investment advice."
        }
      ]
    },
    "ru": {
      "tag": "Эмитенты и отели",
      "title": "BUVA завершила допэмиссию на 1,54 трлн рупий; средний тариф Alila Villas Uluwatu превысил 12,21 млн рупий за ночь",
      "summary": "На публичной презентации 16 декабря 2026 года PT Bukit Uluwatu Villa Tbk (BUVA) сообщила о привлечении около 1,54 трлн рупий, росте операционной прибыли на 26,53% и среднего тарифа Alila Villas Uluwatu на 10,22%.",
      "body": [
        {
          "p": "PT Bukit Uluwatu Villa Tbk (BUVA), владелец курортов Alila на Бали, провела ежегодную публичную презентацию в среду, 16 декабря 2026 года. Компания сообщила, что вторая допэмиссия с преимущественным правом (rights issue) принесла около 1,54 трлн рупий: 6 154 263 660 новых акций по 250 рупий. Эмиссию одобрило ВОСА 26 февраля 2026 года, OJK признало её эффективной 5 октября 2026 года."
        },
        {
          "h": "Главное"
        },
        {
          "ul": [
            "Около 73% средств направляется на расширение земельного банка и проекты (развитие территории в Улувату, реновация Alila Ubud, комплекс Lagoi на Бинтане), около 27% — на погашение долга, включая досрочное погашение всей основной суммы кредита Bank Mandiri в 417,8 млрд рупий 20 ноября 2026 года.",
            "За период до 30 сентября 2026 года выручка выросла на 9,37% до 315,75 млрд рупий, операционная прибыль — на 26,53% до 76,47 млрд рупий; маржа EBITDA 35,1% (ранее 32,4%).",
            "Прибыль за период — 40,90 млрд рупий против 109,07 млрд, поскольку в прошлом году была доля прибыли 78,35 млрд рупий от продажи актива в Лабуан-Баджо.",
            "Alila Villas Uluwatu: загрузка 65,65%, средний тариф вырос на 10,22% — примерно до 12,21 млн рупий за ночь. Alila Ubud — 72,08%, Alila Manggis — 46,03%."
          ]
        },
        {
          "h": "Что это значит для покупателей и инвесторов"
        },
        {
          "p": "С точки зрения Bali Are Property, показатели Alila Villas Uluwatu — редко публикуемый ориентир: средний тариф выше 12 млн рупий за ночь и всё ещё растёт двузначными темпами. Вместе с планами развития территории в Улувату со стороны публичной компании с небольшой долговой нагрузкой (отношение обязательств к капиталу 25,5%) это показывает, что институциональный капитал по-прежнему верит в люксовый сегмент на Буките. Инвесторам в виллы стоит воспринимать эти цифры как верхнюю планку сегмента брендовых курортов — прогноз для частной виллы лучше строить на более консервативных загрузке и тарифе."
        },
        {
          "note": "Это не рекомендация покупать или продавать акции и не инвестиционный совет."
        }
      ]
    }
  },
  {
    "slug": "presiden-akan-jual-sebagian-besar-hotel-bumn-new-asia-forum",
    "date": "2026-12-21",
    "ig": {
      "stat": "1.074",
      "statL": "jumlah BUMN; 400 sudah ditutup, ±70 akan dipertahankan",
      "h": "Presiden akan jual sebagian besar hotel milik pemerintah",
      "pts": [
        "Disampaikan di New Asia Forum, The Mulia Nusa Dua, 3 Des 2026",
        "\"Perusahaan swasta lebih memahami cara mengelola hotel\"",
        "Pelabuhan, bandara, dan jalan tol juga dibuka untuk swasta"
      ],
      "arti": "Bila terealisasi, aset hotel negara bisa masuk pasar — peluang langka bagi investor besar."
    },
    "sources": [
      {
        "t": "RMOL.id – Prabowo Bakal Jual Sebagian Besar Hotel Milik BUMN (4 Des 2026)",
        "u": "https://rmol.id/read/2026/12/04/730688/prabowo-bakal-jual-sebagian-besar-hotel-milik-bumn"
      },
      {
        "t": "ANTARA Bali – New Asia Forum capai lebih 30 MoU dan peluang investasi 194 miliar USD (video, 5 Des 2026)",
        "u": "https://bali.antaranews.com/video/5900107/new-asia-forum-capai-lebih-30-mou-dan-peluang-investasi-194-miliar-usd"
      }
    ],
    "id": {
      "tag": "Investasi",
      "title": "Presiden umumkan rencana menjual sebagian besar hotel milik pemerintah di New Asia Forum Nusa Dua",
      "summary": "Dalam pidato di New Asia Forum 2026 di The Mulia, Nusa Dua, pada 3 Desember 2026, Presiden Prabowo menyatakan pemerintah akan menjual sebagian besar hotel milik pemerintah karena swasta dinilai lebih memahami pengelolaannya.",
      "body": [
        {
          "p": "Presiden Prabowo Subianto menyampaikan rencana menjual sebagian besar hotel milik pemerintah dalam pidatonya di New Asia Forum (NAF) 2026 di The Mulia, Nusa Dua, Bali, pada Kamis, 3 Desember 2026. \"Kami juga akan menjual sebagian besar hotel milik pemerintah,\" ujarnya, seraya menambahkan bahwa perusahaan swasta dinilai lebih memahami cara mengelola hotel."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Rencana ini bagian dari perampingan BUMN: dari total 1.074 BUMN, 400 sudah ditutup.",
            "Pemerintah menargetkan penutupan 250 BUMN tambahan hingga 31 Desember 2026; sekitar 70 BUMN yang dinilai strategis dan menguntungkan akan dipertahankan.",
            "Pemerintah juga akan membuka peluang pengelolaan pelabuhan laut, bandara, dan jalan tol kepada swasta.",
            "Menurut ANTARA, NAF 2026 menghasilkan lebih dari 30 MoU dengan peluang investasi 194 miliar dolar AS."
          ]
        },
        {
          "p": "Sumber yang kami baca belum menyebut daftar hotel, mekanisme penjualan, maupun jadwalnya."
        },
        {
          "h": "Artinya bagi investor"
        },
        {
          "p": "Bagi Bali Are Property, ini sinyal yang patut dipantau investor besar. Sejumlah hotel milik negara berada di lokasi pariwisata utama, dan pelepasan aset seperti ini jarang terjadi. Namun selama daftar aset, skema (lelang, penjualan langsung, atau kerja sama) dan jadwalnya belum diumumkan, belum ada yang bisa dihitung. Investor yang tertarik sebaiknya menyiapkan kriteria lokasi dan kemampuan pendanaan lebih dulu, lalu menunggu pengumuman resmi dari pemerintah atau BUMN terkait."
        },
        {
          "note": "Informasi ini bukan nasihat investasi. Rencana pemerintah dapat berubah."
        }
      ]
    },
    "en": {
      "tag": "Investment",
      "title": "President announces plan to sell most government-owned hotels at the New Asia Forum in Nusa Dua",
      "summary": "In a speech at the New Asia Forum 2026 at The Mulia, Nusa Dua, on 3 December 2026, President Prabowo said the government will sell most of its hotels because private companies understand hotel management better.",
      "body": [
        {
          "p": "President Prabowo Subianto announced a plan to sell most government-owned hotels in his speech at the New Asia Forum (NAF) 2026 at The Mulia, Nusa Dua, Bali, on Thursday, 3 December 2026. \"We will also sell most of the government's hotels,\" he said, adding that private companies understand better how to manage hotels."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "The plan is part of streamlining state-owned enterprises (BUMN): of 1,074 BUMN in total, 400 have already been closed.",
            "The government targets closing another 250 BUMN by 31 December 2026; around 70 BUMN considered strategic and profitable will be kept.",
            "The government will also open the operation of seaports, airports and toll roads to the private sector.",
            "According to ANTARA, NAF 2026 produced more than 30 MoUs with investment opportunities of US$194 billion."
          ]
        },
        {
          "p": "The sources we read do not yet name the hotels, the sale mechanism or the timetable."
        },
        {
          "h": "What it means for investors"
        },
        {
          "p": "For Bali Are Property, this is a signal large investors should watch. Several state-owned hotels sit in prime tourism locations, and disposals like this are rare. But until the asset list, the scheme (auction, direct sale or partnership) and the timetable are announced, there is nothing to price yet. Interested investors should prepare their location criteria and funding capacity first, then wait for an official announcement from the government or the relevant state-owned company."
        },
        {
          "note": "This is not investment advice. Government plans may change."
        }
      ]
    },
    "ru": {
      "tag": "Инвестиции",
      "title": "Президент объявил о планах продать большую часть государственных отелей на New Asia Forum в Нуса-Дуа",
      "summary": "Выступая на New Asia Forum 2026 в отеле The Mulia в Нуса-Дуа 3 декабря 2026 года, президент Прабово заявил, что правительство продаст большую часть принадлежащих ему отелей, поскольку частные компании лучше умеют ими управлять.",
      "body": [
        {
          "p": "Президент Прабово Субианто объявил о планах продать большую часть государственных отелей в своей речи на New Asia Forum (NAF) 2026 в The Mulia, Нуса-Дуа, Бали, в четверг, 3 декабря 2026 года. «Мы также продадим большую часть отелей, принадлежащих правительству», — сказал он, добавив, что частные компании лучше понимают, как управлять отелями."
        },
        {
          "h": "Главное"
        },
        {
          "ul": [
            "План — часть сокращения числа госпредприятий (BUMN): из 1074 BUMN 400 уже закрыты.",
            "Правительство планирует закрыть ещё 250 BUMN до 31 декабря 2026 года; около 70 BUMN, признанных стратегическими и прибыльными, сохранят.",
            "Правительство также откроет частному сектору управление морскими портами, аэропортами и платными дорогами.",
            "По данным ANTARA, на NAF 2026 подписано более 30 меморандумов с инвестиционными возможностями на 194 млрд долларов США."
          ]
        },
        {
          "p": "В прочитанных нами источниках пока не названы ни конкретные отели, ни механизм продажи, ни сроки."
        },
        {
          "h": "Что это значит для инвесторов"
        },
        {
          "p": "Для Bali Are Property это сигнал, за которым стоит следить крупным инвесторам. Ряд государственных отелей расположен в ключевых туристических локациях, и такие продажи бывают редко. Но пока не объявлены список активов, схема (аукцион, прямая продажа или партнёрство) и сроки, оценивать нечего. Заинтересованным инвесторам стоит заранее определить критерии по локации и возможности финансирования, а затем дождаться официального объявления правительства или соответствующего госпредприятия."
        },
        {
          "note": "Это не инвестиционный совет. Планы правительства могут измениться."
        }
      ]
    }
  },
  {
    "slug": "sengketa-proyek-oceaniq-villas-sawangan-gugatan-rp18-miliar",
    "date": "2026-12-21",
    "ig": {
      "stat": "Rp18,29 M",
      "statL": "nilai gugatan kontraktor terhadap pengembang Oceaniq Villas",
      "h": "Kontraktor gugat pengembang villa di Sawangan Rp18,29 M",
      "pts": [
        "Gugatan wanprestasi didaftarkan di PN Denpasar, April 2026",
        "Materiil Rp13,3 M + immateriil Rp5 M; retensi & pekerjaan tambahan",
        "Sidang saksi dan ahli digelar 7 Desember 2026"
      ],
      "arti": "Beli villa inden? Cek progres, kontraktor, dan jadwal serah terima sebelum membayar bertahap."
    },
    "sources": [
      {
        "t": "NusaBali – Sengketa Pembayaran Proyek Oceaniq Villas, Kontraktor Gugat Rp18,29 Miliar (7 Des 2026)",
        "u": "https://www.nusabali.com/berita/238407/sengketa-pembayaran-proyek-oceaniq-villas-kontraktor-gugat-rp1829-miliar"
      }
    ],
    "id": {
      "tag": "Kuta Selatan",
      "title": "Sengketa pembayaran proyek Oceaniq Villas di Sawangan: kontraktor gugat pengembang Rp18,29 miliar",
      "summary": "CV ASA Group Nusantara menggugat PT Inside Development Group di PN Denpasar sebesar Rp18,29 miliar terkait pembayaran pekerjaan proyek Oceaniq Villas di Sawangan, Kuta Selatan. Sidang saksi dan ahli digelar 7 Desember 2026.",
      "body": [
        {
          "p": "Proyek villa Oceaniq Villas di kawasan Sawangan, Kuta Selatan, Badung, menjadi objek sengketa perdata di Pengadilan Negeri Denpasar. Kontraktor CV ASA Group Nusantara menggugat pengembang PT Inside Development Group (IDG) atas dugaan wanprestasi. Gugatan didaftarkan pada April 2026, dan pada 7 Desember 2026 majelis hakim yang diketuai Suarta memeriksa saksi dan ahli."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Total gugatan Rp18.297.703.441: ganti rugi materiil Rp13.297.703.441 dan immateriil Rp5 miliar.",
            "Materiil terdiri dari kekurangan pembayaran pekerjaan sekitar Rp10,53 miliar dan biaya tenaga kerja, peralatan, kendaraan, akomodasi, listrik, serta komunikasi sekitar Rp2,76 miliar.",
            "Penggugat mendalilkan kekurangan berupa retensi, progres pekerjaan, selisih volume, dan pekerjaan tambahan (variation order).",
            "Seorang saksi menyebut baru vila nomor 1, 2, dan 13 yang diterima pemberi kerja, sementara nomor 4, 5, 7, dan 10 disebut belum diterima.",
            "Kuasa hukum tergugat tidak berkomentar soal substansi gugatan dan menyatakan menghormati proses hukum."
          ]
        },
        {
          "h": "Artinya bagi buyer"
        },
        {
          "p": "Bali Are Property tidak menilai siapa yang benar; perkara ini masih berjalan. Namun kasus seperti ini mengingatkan pembeli villa inden (off-plan) di Kuta Selatan bahwa sengketa pengembang dan kontraktor bisa memengaruhi progres pembangunan dan serah terima. Sebelum membayar bertahap, cek legalitas lahan dan PBG, siapa kontraktornya, progres fisik di lapangan, jadwal serah terima, serta klausul PPJB bila proyek terlambat. Kaitkan pembayaran dengan progres yang bisa diverifikasi, dan bila perlu cek perkara di SIPP pengadilan."
        },
        {
          "note": "Informasi ini bukan nasihat hukum. Perkara masih dalam proses dan belum ada putusan."
        }
      ]
    },
    "en": {
      "tag": "South Kuta",
      "title": "Payment dispute over Oceaniq Villas in Sawangan: contractor sues developer for Rp18.29 billion",
      "summary": "CV ASA Group Nusantara is suing PT Inside Development Group at the Denpasar District Court for Rp18.29 billion over payment for work on the Oceaniq Villas project in Sawangan, South Kuta. Witnesses and experts were heard on 7 December 2026.",
      "body": [
        {
          "p": "The Oceaniq Villas project in Sawangan, South Kuta, Badung, is the subject of a civil dispute at the Denpasar District Court. Contractor CV ASA Group Nusantara is suing developer PT Inside Development Group (IDG) for alleged breach of contract. The suit was filed in April 2026, and on 7 December 2026 the panel chaired by Judge Suarta heard witnesses and experts."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "Total claim Rp18,297,703,441: material damages of Rp13,297,703,441 and immaterial damages of Rp5 billion.",
            "Material damages consist of underpaid work of about Rp10.53 billion and labour, equipment, vehicle, accommodation, electricity and communication costs of about Rp2.76 billion.",
            "The plaintiff cites shortfalls in retention, work progress, volume differences and additional work (variation orders).",
            "A witness said only villas no. 1, 2 and 13 had been accepted by the employer, while no. 4, 5, 7 and 10 had reportedly not been accepted.",
            "The defendant's lawyers did not comment on the substance of the claim and said they respect the legal process."
          ]
        },
        {
          "h": "What it means for buyers"
        },
        {
          "p": "Bali Are Property takes no view on who is right; the case is ongoing. But cases like this remind off-plan villa buyers in South Kuta that disputes between developers and contractors can affect construction progress and handover. Before paying in instalments, check the land title and PBG, who the contractor is, physical progress on site, the handover schedule and the PPJB clauses on delays. Tie payments to verifiable progress and, if needed, check for cases in the court's SIPP system."
        },
        {
          "note": "This is not legal advice. The case is still in progress and no verdict has been issued."
        }
      ]
    },
    "ru": {
      "tag": "Южная Кута",
      "title": "Спор об оплате по проекту Oceaniq Villas в Савангане: подрядчик требует с девелопера 18,29 млрд рупий",
      "summary": "CV ASA Group Nusantara подала иск к PT Inside Development Group в районный суд Денпасара на 18,29 млрд рупий из-за оплаты работ по проекту Oceaniq Villas в Савангане, Южная Кута. 7 декабря 2026 года были заслушаны свидетели и эксперты.",
      "body": [
        {
          "p": "Проект Oceaniq Villas в районе Саванган, Южная Кута, Бадунг, стал предметом гражданского спора в районном суде Денпасара. Подрядчик CV ASA Group Nusantara обвиняет девелопера PT Inside Development Group (IDG) в неисполнении обязательств. Иск подан в апреле 2026 года; 7 декабря 2026 года коллегия под председательством судьи Суарты заслушала свидетелей и экспертов."
        },
        {
          "h": "Главное"
        },
        {
          "ul": [
            "Общая сумма иска — 18 297 703 441 рупия: материальный ущерб 13 297 703 441 рупия и моральный вред 5 млрд рупий.",
            "Материальный ущерб — это недоплата за работы около 10,53 млрд рупий и расходы на рабочую силу, оборудование, транспорт, проживание, электричество и связь около 2,76 млрд рупий.",
            "Истец указывает на недоплату удержаний (retention), за выполненный объём, разницу в объёмах и дополнительные работы (variation order).",
            "Свидетель сообщил, что заказчик принял только виллы № 1, 2 и 13, а № 4, 5, 7 и 10, по его словам, ещё не приняты.",
            "Адвокаты ответчика не стали комментировать суть иска и заявили, что уважают судебный процесс."
          ]
        },
        {
          "h": "Что это значит для покупателей"
        },
        {
          "p": "Bali Are Property не берётся судить, кто прав: дело продолжается. Но такие случаи напоминают покупателям вилл на стадии строительства (off-plan) в Южной Куте, что споры между девелопером и подрядчиком могут повлиять на ход строительства и сдачу объекта. Прежде чем платить по графику, проверьте документы на землю и PBG, кто подрядчик, фактический прогресс на площадке, сроки сдачи и условия PPJB на случай задержки. Привязывайте платежи к проверяемому прогрессу и при необходимости проверьте дела в системе SIPP суда."
        },
        {
          "note": "Это не юридическая консультация. Дело продолжается, решение пока не вынесено."
        }
      ]
    }
  },
  {
    "slug": "ubud-tambah-800-900-kamar-2026-kimpton-sudamala-dibuka",
    "date": "2026-12-21",
    "ig": {
      "stat": "800–900",
      "statL": "kamar baru di Ubud sepanjang 2026 (perkiraan COO Sudamala Resorts)",
      "h": "Ubud kebanjiran hotel baru: Kimpton & Sudamala dibuka",
      "pts": [
        "Kimpton Suntaya Ubud: 101 akomodasi, suite & villa ber-private pool",
        "Sudamala Resort Ubud resmi dibuka 18 Desember 2026",
        "Okupansi hotel di Gianyar pekan ini 70–80% (Novotel Ubud)"
      ],
      "arti": "Persaingan sewa harian di Ubud makin ketat — hitung okupansi villa investasi secara realistis."
    },
    "sources": [
      {
        "t": "IHG – Bali, meet Kimpton: Kimpton Suntaya Bali Ubud opens in Indonesia's cultural heart (2 Des 2026)",
        "u": "https://www.ihgplc.com/en/news-and-media/news-releases/2026/bali-meet-kimpton-kimpton-suntaya-bali-ubud-opens-in-indonesias-cultural-heart"
      },
      {
        "t": "Hospitality Net – Kimpton Suntaya Bali Ubud marks brand's debut in Indonesia (9 Des 2026)",
        "u": "https://www.hospitalitynet.org/announcement/41015566/kimpton-suntaya-bali-ubud-marks-brands-debut-in-indonesia"
      },
      {
        "t": "Warta Bali Online – Sudamala Resort Ubud Resmi Dibuka (19 Des 2026)",
        "u": "https://wartabalionline.com/2026/12/19/sudamala-resort-ubud-resmi-dibuka/"
      },
      {
        "t": "NusaBali – Isu Bali Sepi Akhir Tahun, Perlu Cek Baseline Kunjungan (20 Des 2026)",
        "u": "https://www.nusabali.com/berita/239502/isu-bali-sepi-akhir-tahun-perlu-cek-baseline-kunjungan"
      }
    ],
    "id": {
      "tag": "Hotel & Pasar",
      "title": "Ubud bertambah 800–900 kamar sepanjang 2026: Kimpton dan Sudamala Resort Ubud resmi dibuka",
      "summary": "Kimpton Suntaya Bali Ubud, hotel Kimpton pertama di Indonesia, dibuka awal Desember 2026 dan Sudamala Resort Ubud diresmikan 18 Desember 2026. Pelaku industri memperkirakan sekitar 800–900 kamar baru hadir di Ubud sepanjang tahun ini.",
      "body": [
        {
          "p": "Pasokan hotel di Ubud terus bertambah menjelang akhir 2026. IHG Hotels & Resorts mengumumkan pembukaan Kimpton Suntaya Bali Ubud pada 2 Desember 2026, yang menandai kehadiran merek Kimpton di Indonesia. Dua pekan kemudian, Sudamala Resort Ubud resmi dibuka pada Jumat, 18 Desember 2026."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Kimpton Suntaya Bali Ubud berada di tepi Sungai Wos, Jalan Bisma, dengan 101 akomodasi mulai dari kamar hingga villa dua kamar tidur; setiap suite dan villa memiliki kolam renang pribadi.",
            "Sudamala Resorts, yang sudah sekitar 15 tahun hadir di Sanur, kini membuka resort di Ubud.",
            "COO Sudamala Resorts Ricky Putra memperkirakan sekitar 800–900 kamar bertambah di Ubud sepanjang 2026.",
            "Menurut Ricky, okupansi Sudamala periode Natal 75–80% dan pemesanan Tahun Baru sekitar 70%; jeda waktu pemesanan tamu asing tahun ini lebih pendek dari biasanya.",
            "Novotel Bali Ubud Resort menyebut okupansi di area Gianyar pekan ini 70–80%."
          ]
        },
        {
          "h": "Artinya bagi investor dan pemilik lahan"
        },
        {
          "p": "Dari sudut pandang Bali Are Property, masuknya merek global seperti Kimpton menegaskan daya tarik Ubud bagi operator hotel dan tamu premium — kabar baik bagi pemilik lahan strategis di sana. Di sisi lain, tambahan ratusan kamar dalam setahun berarti persaingan lebih ketat bagi villa sewa harian. Calon investor villa di Ubud sebaiknya menghitung proyeksi pendapatan dengan okupansi realistis, memperhatikan musim sepi setelah awal Januari, dan memilih produk yang berbeda dari hotel baru di sekitarnya."
        }
      ]
    },
    "en": {
      "tag": "Hotels & market",
      "title": "Ubud adds 800–900 rooms in 2026: Kimpton and Sudamala Resort Ubud officially open",
      "summary": "Kimpton Suntaya Bali Ubud, the first Kimpton in Indonesia, opened in early December 2026 and Sudamala Resort Ubud was inaugurated on 18 December 2026. Industry players estimate around 800–900 new rooms arrived in Ubud this year.",
      "body": [
        {
          "p": "Hotel supply in Ubud keeps growing as 2026 draws to a close. IHG Hotels & Resorts announced the opening of Kimpton Suntaya Bali Ubud on 2 December 2026, marking the Kimpton brand's arrival in Indonesia. Two weeks later, Sudamala Resort Ubud officially opened on Friday, 18 December 2026."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "Kimpton Suntaya Bali Ubud sits beside the Wos River on Jalan Bisma, with 101 accommodations ranging from rooms to two-bedroom villas; every suite and villa has a private pool.",
            "Sudamala Resorts, present in Sanur for about 15 years, has now opened a resort in Ubud.",
            "Sudamala Resorts COO Ricky Putra estimates around 800–900 rooms were added in Ubud during 2026.",
            "According to Ricky, Sudamala's Christmas occupancy is 75–80% and New Year bookings around 70%; foreign guests' booking lead time is shorter than usual this year.",
            "Novotel Bali Ubud Resort put occupancy in the Gianyar area this week at 70–80%."
          ]
        },
        {
          "h": "What it means for investors and landowners"
        },
        {
          "p": "From Bali Are Property's perspective, the arrival of global brands like Kimpton confirms Ubud's appeal to hotel operators and premium guests — good news for owners of strategic land there. On the other hand, several hundred extra rooms in a year means tougher competition for nightly villa rentals. Prospective villa investors in Ubud should model income with realistic occupancy, account for the quiet season after early January, and choose a product that stands out from the new hotels nearby."
        }
      ]
    },
    "ru": {
      "tag": "Отели и рынок",
      "title": "В Убуде за 2026 год прибавилось 800–900 номеров: открылись Kimpton и Sudamala Resort Ubud",
      "summary": "Kimpton Suntaya Bali Ubud, первый Kimpton в Индонезии, открылся в начале декабря 2026 года, а Sudamala Resort Ubud — 18 декабря 2026 года. По оценке участников рынка, за год в Убуде появилось около 800–900 новых номеров.",
      "body": [
        {
          "p": "Гостиничное предложение в Убуде продолжает расти к концу 2026 года. IHG Hotels & Resorts объявила об открытии Kimpton Suntaya Bali Ubud 2 декабря 2026 года — это приход бренда Kimpton в Индонезию. Через две недели, в пятницу, 18 декабря 2026 года, официально открылся Sudamala Resort Ubud."
        },
        {
          "h": "Главное"
        },
        {
          "ul": [
            "Kimpton Suntaya Bali Ubud расположен у реки Вос на Jalan Bisma: 101 вариант размещения — от номеров до вилл с двумя спальнями; у каждого люкса и виллы есть собственный бассейн.",
            "Sudamala Resorts, работающая в Сануре около 15 лет, открыла курорт в Убуде.",
            "COO Sudamala Resorts Рикки Путра оценивает, что за 2026 год в Убуде добавилось около 800–900 номеров.",
            "По его словам, загрузка Sudamala на Рождество — 75–80%, бронирования на Новый год — около 70%; иностранные гости в этом году бронируют позже обычного.",
            "Novotel Bali Ubud Resort оценивает загрузку в районе Гьяньяр на этой неделе в 70–80%."
          ]
        },
        {
          "h": "Что это значит для инвесторов и владельцев земли"
        },
        {
          "p": "С точки зрения Bali Are Property, приход глобальных брендов вроде Kimpton подтверждает привлекательность Убуда для гостиничных операторов и премиальных гостей — хорошая новость для владельцев стратегических участков. С другой стороны, сотни новых номеров за год означают более жёсткую конкуренцию для посуточной аренды вилл. Потенциальным инвесторам в виллы в Убуде стоит считать доходность при реалистичной загрузке, учитывать низкий сезон после начала января и выбирать продукт, который отличается от новых отелей поблизости."
        }
      ]
    }
  },
  {
    "slug": "bandara-ngurah-rai-nataru-2026-proyeksi-1-38-juta-penumpang",
    "date": "2026-12-21",
    "ig": {
      "stat": "1,38 juta",
      "statL": "proyeksi penumpang Bandara Ngurah Rai selama Nataru 2026/2027",
      "h": "Ngurah Rai siapkan 273 extra flight untuk Nataru",
      "pts": [
        "Posko 18 Des 2026–5 Jan 2027; naik 1% dari 1,37 juta",
        "Puncak 28 Desember: 79,7 ribu penumpang dalam sehari",
        "273 extra flight dari 7 maskapai, 269 di antaranya domestik"
      ],
      "arti": "Permintaan liburan tetap tinggi — musim ramai bagi villa sewa harian, tapi jalan ke Bukit padat."
    },
    "sources": [
      {
        "t": "ANTARA Bali – Bandara Ngurah Rai buka posko Nataru diproyeksi layani 1,38 juta penumpang (18 Des 2026)",
        "u": "https://bali.antaranews.com/berita/422033/bandara-ngurah-rai-buka-posko-nataru-diproyeksi-layani-138-juta-penumpang"
      },
      {
        "t": "CNN Indonesia – Libur Nataru, Bandara Ngurah Rai Bali Proyeksikan 1,38 Juta Penumpang (19 Des 2026)",
        "u": "https://www.cnnindonesia.com/ekonomi/20261219091602-92-1440740/libur-nataru-bandara-ngurah-rai-bali-proyeksikan-138-juta-penumpang"
      }
    ],
    "id": {
      "tag": "Infrastruktur",
      "title": "Bandara Ngurah Rai proyeksikan 1,38 juta penumpang selama Nataru, siapkan 273 penerbangan tambahan",
      "summary": "Bandara I Gusti Ngurah Rai membuka posko Natal dan Tahun Baru 18 Desember 2026–5 Januari 2027 dan memproyeksikan 1,38 juta penumpang, naik 1% dari periode sebelumnya, dengan puncak harian 79,7 ribu penumpang pada 28 Desember.",
      "body": [
        {
          "p": "Bandara Internasional I Gusti Ngurah Rai membuka Posko Terpadu Angkutan Udara Natal dan Tahun Baru selama 19 hari, 18 Desember 2026 hingga 5 Januari 2027. General Manager Bandara I Gusti Ngurah Rai Nugroho Jati memproyeksikan 1,38 juta penumpang selama periode itu, naik 1% dibanding Nataru sebelumnya yang melayani 1,37 juta penumpang."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Proyeksi puncak harian: 23 Desember 78,8 ribu, 28 Desember 79,7 ribu (tertinggi), 31 Desember 78,3 ribu, dan 3 Januari 2027 79,5 ribu penumpang.",
            "Per 18 Desember, tujuh maskapai mengajukan 273 penerbangan tambahan (extra flight): 269 domestik dan 4 internasional.",
            "Rute domestik tambahan terbanyak: Tangerang (CGK) 124, Labuan Bajo 44, dan Makassar 43; penerbangan internasional tambahan oleh Batik Air Malaysia ke Subang, Selangor.",
            "Posko lalu lintas disiagakan di pintu masuk bandara dan Simpang Wisti Sabha, termasuk kendaraan derek."
          ]
        },
        {
          "h": "Artinya bagi pemilik villa dan calon buyer"
        },
        {
          "p": "Menurut Bali Are Property, angka yang stabil (naik tipis 1%) menunjukkan permintaan liburan akhir tahun ke Bali tetap kuat, terutama dari pasar domestik. Bagi pemilik villa sewa harian, ini masa panen — pastikan izin usaha akomodasi dan pembayaran pajak tertib karena pengawasan biasanya meningkat. Bagi calon buyer yang ingin survei lokasi di Kuta Selatan atau Canggu, hindari tanggal puncak bila bisa, karena akses dari bandara ke Bukit dan Badung utara biasanya padat; atur jadwal survei di pagi hari atau setelah 5 Januari."
        }
      ]
    },
    "en": {
      "tag": "Infrastructure",
      "title": "Ngurah Rai Airport projects 1.38 million passengers over the holidays, prepares 273 extra flights",
      "summary": "I Gusti Ngurah Rai Airport opened its Christmas and New Year command post from 18 December 2026 to 5 January 2027 and projects 1.38 million passengers, up 1% on the previous period, with a daily peak of 79,700 passengers on 28 December.",
      "body": [
        {
          "p": "I Gusti Ngurah Rai International Airport opened its integrated Christmas and New Year air transport command post for 19 days, from 18 December 2026 to 5 January 2027. Airport General Manager Nugroho Jati projects 1.38 million passengers over the period, up 1% on the previous holiday season, which handled 1.37 million passengers."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "Projected daily peaks: 23 December 78,800, 28 December 79,700 (the highest), 31 December 78,300 and 3 January 2027 79,500 passengers.",
            "As of 18 December, seven airlines had requested 273 extra flights: 269 domestic and 4 international.",
            "Top extra domestic routes: Tangerang (CGK) 124, Labuan Bajo 44 and Makassar 43; the extra international flights are by Batik Air Malaysia to Subang, Selangor.",
            "Traffic posts are in place at the airport entrance and the Wisti Sabha intersection, including tow trucks."
          ]
        },
        {
          "h": "What it means for villa owners and prospective buyers"
        },
        {
          "p": "According to Bali Are Property, the stable figure (a slight 1% rise) shows year-end holiday demand for Bali remains strong, especially from the domestic market. For owners of nightly-rental villas this is harvest time — make sure your accommodation business licence and tax payments are in order, as enforcement usually steps up. Prospective buyers planning site visits in South Kuta or Canggu should avoid the peak dates if possible, as access from the airport to the Bukit and north Badung is usually congested; schedule viewings in the morning or after 5 January."
        }
      ]
    },
    "ru": {
      "tag": "Инфраструктура",
      "title": "Аэропорт Нгурах-Рай ожидает 1,38 млн пассажиров в праздники и готовит 273 дополнительных рейса",
      "summary": "Аэропорт И Густи Нгурах-Рай открыл штаб на период Рождества и Нового года с 18 декабря 2026 по 5 января 2027 года и ожидает 1,38 млн пассажиров — на 1% больше прошлого периода, с суточным пиком 79,7 тыс. пассажиров 28 декабря.",
      "body": [
        {
          "p": "Международный аэропорт И Густи Нгурах-Рай открыл объединённый штаб авиаперевозок на Рождество и Новый год на 19 дней — с 18 декабря 2026 по 5 января 2027 года. Генеральный менеджер аэропорта Нугрохо Джати ожидает 1,38 млн пассажиров за этот период — на 1% больше, чем в прошлый праздничный сезон (1,37 млн)."
        },
        {
          "h": "Главное"
        },
        {
          "ul": [
            "Прогноз суточных пиков: 23 декабря — 78,8 тыс., 28 декабря — 79,7 тыс. (максимум), 31 декабря — 78,3 тыс., 3 января 2027 года — 79,5 тыс. пассажиров.",
            "На 18 декабря семь авиакомпаний запросили 273 дополнительных рейса: 269 внутренних и 4 международных.",
            "Больше всего дополнительных внутренних рейсов в Тангеранг (CGK) — 124, Лабуан-Баджо — 44 и Макассар — 43; дополнительные международные рейсы выполняет Batik Air Malaysia в Субанг (Селангор).",
            "У въезда в аэропорт и на перекрёстке Wisti Sabha работают посты дорожного контроля, включая эвакуаторы."
          ]
        },
        {
          "h": "Что это значит для владельцев вилл и покупателей"
        },
        {
          "p": "По мнению Bali Are Property, стабильная цифра (рост на 1%) показывает, что спрос на новогодний отдых на Бали остаётся высоким, особенно со стороны внутреннего рынка. Для владельцев вилл с посуточной арендой это сезон заработка — убедитесь, что лицензия на размещение и уплата налогов в порядке: контроль в такие периоды обычно усиливается. Покупателям, планирующим осмотр объектов в Южной Куте или Чангу, лучше избегать пиковых дат: дорога из аэропорта на Букит и в северный Бадунг обычно загружена; планируйте просмотры на утро или после 5 января."
        }
      ]
    }
  },
  {
    "slug": "nusa-dua-sertifikasi-gstc-destinasi-pertama-indonesia",
    "date": "2026-12-14",
    "ig": {
      "stat": "GSTC",
      "statL": "The Nusa Dua jadi kawasan pertama di Indonesia bersertifikat GSTC Destinasi",
      "h": "The Nusa Dua raih sertifikasi GSTC Destinasi pertama di RI",
      "pts": [
        "Diserahkan 13 Des 2026 di Management Office The Nusa Dua, Badung",
        "4 pilar: tata kelola, manfaat sosial-ekonomi, budaya, lingkungan",
        "Audit surveilans GSTC dijadwalkan 2027 untuk memantau kepatuhan"
      ],
      "arti": "Standar global menambah daya tarik kawasan Nusa Dua bagi tamu premium dan investor di Kuta Selatan."
    },
    "sources": [
      {
        "t": "ANTARA Bali – The Nusa Dua kantongi sertifikasi keberlanjutan global (14 Des 2026)",
        "u": "https://bali.antaranews.com/berita/421679/the-nusa-dua-kantongi-sertifikasi-keberlanjutan-global"
      },
      {
        "t": "ANTARA Bali – ITDC perkuat kemitraan dengan tenant di kawasan The Nusa Dua (11 Des 2026)",
        "u": "https://bali.antaranews.com/foto/421455/itdc-perkuat-kemitraan-dengan-tenant-di-kawasan-the-nusa-dua"
      }
    ],
    "id": {
      "tag": "Kuta Selatan",
      "title": "The Nusa Dua jadi kawasan pertama di Indonesia yang meraih sertifikasi GSTC Destinasi",
      "summary": "Kawasan pariwisata The Nusa Dua yang dikelola ITDC menerima sertifikasi Global Sustainable Tourism Council (GSTC) Destinasi pada 13 Desember 2026, yang pertama di Indonesia.",
      "body": [
        {
          "p": "Kawasan pariwisata The Nusa Dua di Kabupaten Badung menerima sertifikasi Global Sustainable Tourism Council (GSTC) Destinasi dalam acara di Wantilan, Management Office The Nusa Dua, pada Minggu, 13 Desember 2026. Menurut pengelolanya, InJourney Tourism Development Corporation (ITDC), The Nusa Dua kini menjadi kawasan pertama di Indonesia yang tersertifikasi dengan standar pariwisata berkelanjutan internasional ini."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Sertifikasi mencakup empat pilar: pengelolaan destinasi berkelanjutan, manfaat sosial dan ekonomi bagi masyarakat lokal, pelestarian warisan budaya, dan perlindungan lingkungan.",
            "Plt. Direktur Utama ITDC Ahmad Fajar mengaitkan capaian ini dengan filosofi Tri Hita Karana.",
            "Perwakilan lembaga penilai Control Union, Gayan Wejesiriwardana, menyebut penilaian dilakukan objektif berdasarkan bukti penerapan di lapangan.",
            "Audit surveilans GSTC Destinasi dijadwalkan pada 2027 untuk memantau kepatuhan berkelanjutan.",
            "Beberapa hari sebelumnya, 10 Desember 2026, ITDC menggelar acara apresiasi bagi hotel dan tenant The Nusa Dua untuk memperkuat sinergi dan menjaga kualitas layanan kawasan."
          ]
        },
        {
          "h": "Artinya bagi buyer, investor, dan pemilik lahan"
        },
        {
          "p": "Nusa Dua adalah salah satu kawasan resort terencana tertua di Bali dan bertetangga langsung dengan Benoa, Ungasan, Kutuh, dan Jimbaran. Sertifikasi global seperti ini memperkuat citra kawasan di mata wisatawan premium, operator hotel, dan pembeli asing yang makin memperhatikan aspek keberlanjutan. Bagi Bali Are Property (agen properti independen sejak 2009), sinyal ini positif untuk properti di sekitar Nusa Dua, terutama villa sewa yang menyasar tamu keluarga dan MICE. Namun nilai properti tetap ditentukan oleh legalitas, akses, dan harga per m² yang wajar, jadi bandingkan beberapa listing sebelum memutuskan."
        },
        {
          "note": "Informasi ini bukan nasihat investasi."
        }
      ]
    },
    "en": {
      "tag": "South Kuta",
      "title": "The Nusa Dua becomes the first area in Indonesia to earn GSTC Destination certification",
      "summary": "The Nusa Dua tourism area, managed by ITDC, received Global Sustainable Tourism Council (GSTC) Destination certification on 13 December 2026, the first in Indonesia.",
      "body": [
        {
          "p": "The Nusa Dua tourism area in Badung Regency received Global Sustainable Tourism Council (GSTC) Destination certification at a ceremony at the Wantilan, Management Office The Nusa Dua, on Sunday, 13 December 2026. According to its manager, InJourney Tourism Development Corporation (ITDC), The Nusa Dua is now the first area in Indonesia certified to this international sustainable tourism standard."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "The certification covers four pillars: sustainable destination management, social and economic benefits for local communities, cultural heritage preservation, and environmental protection.",
            "ITDC acting President Director Ahmad Fajar linked the achievement to the Tri Hita Karana philosophy.",
            "Gayan Wejesiriwardana of the assessor Control Union said the assessment was objective and based on evidence of implementation on the ground.",
            "A GSTC Destination surveillance audit is scheduled for 2027 to monitor ongoing compliance.",
            "A few days earlier, on 10 December 2026, ITDC held an appreciation event for hotels and tenants of The Nusa Dua to strengthen synergy and maintain service quality in the area."
          ]
        },
        {
          "h": "What it means for buyers, investors and landowners"
        },
        {
          "p": "Nusa Dua is one of Bali's oldest planned resort areas and borders Benoa, Ungasan, Kutuh and Jimbaran. A global certification like this strengthens the area's image among premium travellers, hotel operators and foreign buyers who increasingly look at sustainability. For Bali Are Property (an independent agency since 2009), this is a positive signal for property around Nusa Dua, especially rental villas aimed at families and MICE guests. Property value, however, still depends on legal status, access and a fair price per m², so compare several listings before deciding."
        },
        {
          "note": "This is not investment advice."
        }
      ]
    },
    "ru": {
      "tag": "Южная Кута",
      "title": "The Nusa Dua стала первым районом Индонезии с сертификатом GSTC для дестинаций",
      "summary": "Туристический район The Nusa Dua под управлением ITDC 13 декабря 2026 года получил сертификат Global Sustainable Tourism Council (GSTC) для дестинаций — первый в Индонезии.",
      "body": [
        {
          "p": "Туристический район The Nusa Dua в округе Бадунг получил сертификат Global Sustainable Tourism Council (GSTC) для дестинаций на церемонии в Wantilan, Management Office The Nusa Dua, в воскресенье, 13 декабря 2026 года. По словам управляющей компании InJourney Tourism Development Corporation (ITDC), The Nusa Dua стала первым районом Индонезии, сертифицированным по этому международному стандарту устойчивого туризма."
        },
        {
          "h": "Главные факты"
        },
        {
          "ul": [
            "Сертификация охватывает четыре направления: устойчивое управление дестинацией, социальную и экономическую пользу для местных жителей, сохранение культурного наследия и защиту окружающей среды.",
            "И. о. президент-директора ITDC Ахмад Фаджар связал это достижение с философией Три Хита Карана.",
            "Представитель оценщика Control Union Гаян Веджесиривардана заявил, что оценка была объективной и основана на подтверждённой практике на месте.",
            "Надзорный аудит GSTC для дестинаций запланирован на 2027 год для контроля дальнейшего соответствия.",
            "За несколько дней до этого, 10 декабря 2026 года, ITDC провела мероприятие благодарности для отелей и арендаторов The Nusa Dua, чтобы укрепить сотрудничество и сохранить качество сервиса в районе."
          ]
        },
        {
          "h": "Что это значит для покупателей, инвесторов и владельцев земли"
        },
        {
          "p": "Нуса-Дуа — один из старейших спланированных курортных районов Бали, граничащий с Беноа, Унгасаном, Кутухом и Джимбараном. Такая международная сертификация укрепляет имидж района в глазах премиальных туристов, гостиничных операторов и иностранных покупателей, которые всё больше обращают внимание на устойчивость. Для Bali Are Property (независимое агентство с 2009 года) это позитивный сигнал для недвижимости вокруг Нуса-Дуа, особенно арендных вилл для семей и гостей MICE. Однако стоимость объекта по-прежнему зависит от юридического статуса, подъезда и разумной цены за м², поэтому сравните несколько объектов перед решением."
        },
        {
          "note": "Это не инвестиционная рекомендация."
        }
      ]
    }
  },
  {
    "slug": "tol-pekutatan-mengwi-tender-2027-usulan-jalur-utara",
    "date": "2026-12-14",
    "ig": {
      "stat": "±42 km",
      "statL": "rencana panjang tol Pekutatan–Mengwi, dari semula ±96 km",
      "h": "Tol Bali jadi Pekutatan–Mengwi, tender ditargetkan 2027",
      "pts": [
        "Gilimanuk–Pekutatan batal ditol, diganti pelebaran jalan nasional",
        "Fraksi Golkar DPRD Bali usul rute utara Gilimanuk–Seririt–Soka",
        "Koster: usulan baru wajib tertulis dengan kajian yang kuat"
      ],
      "arti": "Akses Tabanan dan Jembrana bisa membaik; pastikan rute final sebelum membeli lahan dekat rencana tol."
    },
    "sources": [
      {
        "t": "IDN Times Bali – Rute Tol Gilimanuk Dipersoalkan, Gubernur Koster Minta Kajian Kuat (8 Des 2026)",
        "u": "https://bali.idntimes.com/news/bali/rute-tol-gilimanuk-dipersoalkan-gubernur-koster-minta-kajian-kuat-00-pfsg1-x56s95"
      },
      {
        "t": "Radar Banyuwangi – DPRD Bali Usul Tol Gilimanuk-Mengwi Dialihkan ke Jalur Utara Bali, Ini Alasannya (8 Des 2026)",
        "u": "https://radarbanyuwangi.jawapos.com/nasional/2612080017/dprd-bali-usul-tol-gilimanuk-mengwi-dialihkan-ke-jalur-utara-bali-ini-alasannya"
      }
    ],
    "id": {
      "tag": "Infrastruktur",
      "title": "Tol Bali kini Pekutatan–Mengwi dengan tender 2027, DPRD usul jalur utara Gilimanuk–Seririt–Soka",
      "summary": "Gubernur Wayan Koster menegaskan ruas Gilimanuk–Pekutatan tidak lagi dibangun sebagai tol; tol yang dikerjakan adalah Pekutatan–Mengwi dengan tender direncanakan 2027. Fraksi Golkar DPRD Bali mengusulkan rute alternatif lewat utara.",
      "body": [
        {
          "p": "Dalam rapat paripurna DPRD Bali pada Senin, 7 Desember 2026, anggota Fraksi Golkar Agung Bagus Tri Candra Arka meminta Gubernur Wayan Koster mempertimbangkan perubahan rute tol menjadi Gilimanuk–Seririt–Soka, melewati Jembrana, Buleleng, dan Tabanan."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Menurut Koster, sudah diputuskan ruas Gilimanuk–Pekutatan tidak dibangun tol; jalan nasional yang ada akan dilebarkan dan ditingkatkan.",
            "Tol yang direncanakan membentang dari Pekutatan (Jembrana) ke Mengwi (Badung). Radar Banyuwangi mencatat panjangnya sekitar 42 km, turun dari sekitar 96 km pada rencana awal.",
            "Tender tol Pekutatan–Mengwi direncanakan pada 2027, sesuai paparan Kementerian PU di rapat Komisi V DPR RI yang disampaikan Koster.",
            "Golkar menilai rute utara dapat membuka akses ke Lovina, Singaraja, Kintamani, Amed, Tulamben, dan Padang Bai, serta mengurangi ketimpangan; disebutkan sekitar 95% investasi Bali terpusat di Sarbagita.",
            "Koster meminta usulan baru diajukan tertulis dengan argumentasi dan kajian yang kuat, karena proses perencanaan sudah berjalan dan tender segera dimulai."
          ]
        },
        {
          "h": "Artinya bagi buyer, investor, dan pemilik lahan"
        },
        {
          "p": "Tol akan memperpendek waktu tempuh dari barat Bali ke koridor Mengwi, pintu menuju Canggu, Kerobokan, dan Denpasar. Lahan di Tabanan dan Jembrana di sekitar rencana tol biasanya cepat dilirik spekulan begitu kabar tender muncul. Bali Are Property (agen properti independen sejak 2009) menyarankan calon buyer tidak membeli hanya berdasarkan isu: tunggu penetapan lokasi resmi, cek zona tata ruang dan status lahan (termasuk LP2B), dan waspadai lahan yang mungkin terkena pembebasan. Selama rute masih diperdebatkan, harga yang sudah memasukkan \"premi tol\" perlu ditawar dengan hati-hati."
        },
        {
          "note": "Informasi ini bukan nasihat hukum atau investasi. Rute dan jadwal proyek dapat berubah sesuai keputusan pemerintah."
        }
      ]
    },
    "en": {
      "tag": "Infrastructure",
      "title": "Bali toll road now Pekutatan–Mengwi with a 2027 tender; DPRD proposes a northern Gilimanuk–Seririt–Soka route",
      "summary": "Governor Wayan Koster said the Gilimanuk–Pekutatan section will no longer be built as a toll road; the planned toll is Pekutatan–Mengwi, with tendering scheduled for 2027. The Golkar faction of the Bali DPRD has proposed an alternative northern route.",
      "body": [
        {
          "p": "At a Bali DPRD plenary session on Monday, 7 December 2026, Golkar faction member Agung Bagus Tri Candra Arka asked Governor Wayan Koster to consider changing the toll route to Gilimanuk–Seririt–Soka, through Jembrana, Buleleng and Tabanan."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "According to Koster, it has been decided that the Gilimanuk–Pekutatan section will not be a toll road; the existing national road will be widened and upgraded.",
            "The planned toll runs from Pekutatan (Jembrana) to Mengwi (Badung). Radar Banyuwangi reports its length at about 42 km, down from about 96 km in the original plan.",
            "Tendering for the Pekutatan–Mengwi toll is planned for 2027, according to the Ministry of Public Works at a DPR RI Commission V hearing, as relayed by Koster.",
            "Golkar argues a northern route could open access to Lovina, Singaraja, Kintamani, Amed, Tulamben and Padang Bai and reduce inequality, citing that about 95% of Bali's investment is concentrated in Sarbagita.",
            "Koster asked that any new proposal be submitted in writing with strong arguments and studies, because planning is already underway and the tender is about to begin."
          ]
        },
        {
          "h": "What it means for buyers, investors and landowners"
        },
        {
          "p": "The toll will cut travel time from western Bali to the Mengwi corridor, the gateway to Canggu, Kerobokan and Denpasar. Land in Tabanan and Jembrana near a planned toll often attracts speculators as soon as tender news appears. Bali Are Property (an independent agency since 2009) advises buyers not to buy on rumours alone: wait for the official route determination, check the spatial zoning and land status (including LP2B farmland protection), and watch out for land that may be subject to acquisition. While the route is still being debated, prices that already include a \"toll premium\" should be negotiated carefully."
        },
        {
          "note": "This is not legal or investment advice. Project routes and schedules may change according to government decisions."
        }
      ]
    },
    "ru": {
      "tag": "Инфраструктура",
      "title": "Платная трасса Бали теперь Пекутатан–Менгви с тендером в 2027 году; DPRD предлагает северный маршрут Гилиманук–Серирит–Сока",
      "summary": "Губернатор Ваян Костер заявил, что участок Гилиманук–Пекутатан больше не будет строиться как платная дорога; планируется трасса Пекутатан–Менгви, тендер намечен на 2027 год. Фракция Golkar в DPRD Бали предложила альтернативный северный маршрут.",
      "body": [
        {
          "p": "На пленарном заседании DPRD Бали в понедельник, 7 декабря 2026 года, член фракции Golkar Агунг Багус Три Чандра Арка попросил губернатора Ваяна Костера рассмотреть изменение маршрута трассы на Гилиманук–Серирит–Сока через Джембрану, Булеленг и Табанан."
        },
        {
          "h": "Главные факты"
        },
        {
          "ul": [
            "По словам Костера, уже решено, что участок Гилиманук–Пекутатан не будет платной дорогой; существующую национальную дорогу расширят и модернизируют.",
            "Планируемая трасса проходит от Пекутатана (Джембрана) до Менгви (Бадунг). По данным Radar Banyuwangi, её длина около 42 км вместо примерно 96 км в первоначальном плане.",
            "Тендер на трассу Пекутатан–Менгви запланирован на 2027 год — так Министерство общественных работ сообщило на слушаниях Комиссии V DPR RI, как передал Костер.",
            "Golkar считает, что северный маршрут откроет доступ к Ловине, Сингарадже, Кинтамани, Амеду, Туламбену и Паданг-Баю и сократит неравенство, указывая, что около 95% инвестиций Бали сосредоточено в Сарбагите.",
            "Костер попросил подавать новые предложения письменно, с вескими аргументами и исследованиями, поскольку планирование уже идёт и тендер скоро начнётся."
          ]
        },
        {
          "h": "Что это значит для покупателей, инвесторов и владельцев земли"
        },
        {
          "p": "Трасса сократит время в пути с запада Бали до коридора Менгви — ворот в Чангу, Керобокан и Денпасар. Земля в Табанане и Джембране рядом с планируемой трассой часто привлекает спекулянтов сразу после новостей о тендере. Bali Are Property (независимое агентство с 2009 года) советует не покупать только на слухах: дождитесь официального утверждения трассы, проверьте зонирование и статус земли (включая охрану сельхозземель LP2B) и учитывайте риск изъятия участка под строительство. Пока маршрут обсуждается, к ценам, уже включающим «премию за трассу», стоит подходить осторожно."
        },
        {
          "note": "Это не юридическая и не инвестиционная рекомендация. Маршрут и сроки проекта могут измениться по решению властей."
        }
      ]
    }
  },
  {
    "slug": "okupansi-hotel-badung-nataru-2026-95-100-persen",
    "date": "2026-12-14",
    "ig": {
      "stat": "95–100%",
      "statL": "proyeksi okupansi hotel Badung saat puncak Natal & Tahun Baru",
      "h": "PHRI: okupansi hotel Badung bisa 95–100% saat Nataru",
      "pts": [
        "Per 7 Des 2026 okupansi awal bulan sekitar 60% (data PHRI Badung)",
        "Puncak libur diperkirakan 27 Desember 2026 – 5 Januari 2027",
        "BPS: wisnus ke Bali Jan–Okt 2026 naik 4,58% dari tahun lalu"
      ],
      "arti": "Musim puncak penting bagi pendapatan villa sewa; pastikan izin lengkap agar bisa menikmatinya dengan tenang."
    },
    "sources": [
      {
        "t": "Balinetizen – Libur Akhir Tahun 2026, Okupansi Hotel di Badung Diprediksi Capai 100 Persen (10 Des 2026)",
        "u": "https://www.balinetizen.com/libur-akhir-tahun-2026-okupansi-hotel-di-badung-diprediksi-capai-100-persen/"
      }
    ],
    "id": {
      "tag": "Pasar hotel",
      "title": "PHRI Bali proyeksikan okupansi hotel di Badung 95–100% saat puncak libur Natal dan Tahun Baru",
      "summary": "PHRI Bali memperkirakan tingkat hunian hotel di Kabupaten Badung mencapai 95–100% pada puncak libur Natal dan Tahun Baru 2026–2027, naik dari sekitar 60% di awal Desember.",
      "body": [
        {
          "p": "Perhimpunan Hotel dan Restoran Indonesia (PHRI) Bali optimistis menyambut musim libur akhir tahun. Sekretaris PHRI Bali Perry Markus menyebut industri pariwisata Bali siap menghadapi lonjakan kunjungan."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Okupansi hotel di Badung pada puncak Natal dan Tahun Baru 2026–2027 diproyeksikan 95–100%.",
            "Data PHRI Badung per 7 Desember 2026 menunjukkan okupansi awal bulan sekitar 60%.",
            "Puncak kunjungan diperkirakan berlangsung 27 Desember 2026 sampai 5 Januari 2027; sebagian wisatawan datang lebih awal untuk Natal, sebagian untuk malam Tahun Baru.",
            "Menurut BPS, kunjungan wisatawan nusantara ke Bali Januari–Oktober 2026 naik 4,58% dibanding periode yang sama 2025.",
            "Perry mengingatkan keberhasilan pariwisata tidak hanya diukur dari jumlah kunjungan atau okupansi, tetapi juga lama tinggal, belanja per wisatawan, dan manfaat langsung bagi warga lokal."
          ]
        },
        {
          "h": "Artinya bagi buyer, investor, dan pemilik lahan"
        },
        {
          "p": "Badung, yang mencakup Kuta, Kuta Utara, dan Kuta Selatan, adalah pusat akomodasi Bali. Okupansi mendekati penuh di musim puncak menunjukkan permintaan menginap tetap kuat, tetapi angka awal Desember sekitar 60% juga mengingatkan bahwa okupansi tidak tinggi sepanjang tahun. Bali Are Property (agen properti independen sejak 2009) menyarankan investor villa menghitung pendapatan dengan rata-rata tahunan, bukan angka puncak, dan memastikan villa memiliki izin usaha akomodasi yang lengkap agar tetap aman beroperasi saat pengawasan diperketat di musim ramai."
        },
        {
          "note": "Informasi ini bukan nasihat investasi. Kinerja sewa setiap properti berbeda."
        }
      ]
    },
    "en": {
      "tag": "Hotel market",
      "title": "PHRI Bali projects 95–100% hotel occupancy in Badung at the Christmas and New Year peak",
      "summary": "PHRI Bali expects hotel occupancy in Badung Regency to reach 95–100% at the peak of the 2026–2027 Christmas and New Year holidays, up from around 60% in early December.",
      "body": [
        {
          "p": "The Indonesian Hotel and Restaurant Association (PHRI) Bali is optimistic about the year-end holiday season. PHRI Bali Secretary Perry Markus said Bali's tourism industry is ready for the surge in visitors."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "Hotel occupancy in Badung at the 2026–2027 Christmas and New Year peak is projected at 95–100%.",
            "PHRI Badung data as of 7 December 2026 show early-month occupancy of around 60%.",
            "The peak is expected from 27 December 2026 to 5 January 2027; some tourists arrive early for Christmas, others for New Year's Eve.",
            "According to BPS, domestic tourist visits to Bali in January–October 2026 rose 4.58% compared with the same period of 2025.",
            "Perry noted that tourism success should not be measured only by arrivals or occupancy, but also by length of stay, spending per tourist and direct benefits to local residents."
          ]
        },
        {
          "h": "What it means for buyers, investors and landowners"
        },
        {
          "p": "Badung, which covers Kuta, North Kuta and South Kuta, is Bali's accommodation hub. Near-full occupancy at peak season shows that demand for stays remains strong, but the early-December figure of around 60% is also a reminder that occupancy is not high all year. Bali Are Property (an independent agency since 2009) advises villa investors to model income on annual averages rather than peak figures, and to make sure the villa has a complete accommodation business licence so it can operate safely when inspections are stepped up in the busy season."
        },
        {
          "note": "This is not investment advice. Rental performance differs for each property."
        }
      ]
    },
    "ru": {
      "tag": "Гостиничный рынок",
      "title": "PHRI Бали прогнозирует загрузку отелей Бадунга 95–100% в пик рождественских и новогодних праздников",
      "summary": "PHRI Бали ожидает, что загрузка отелей в округе Бадунг достигнет 95–100% в пик праздников Рождества и Нового года 2026–2027, против примерно 60% в начале декабря.",
      "body": [
        {
          "p": "Ассоциация отелей и ресторанов Индонезии (PHRI) Бали с оптимизмом встречает сезон новогодних праздников. Секретарь PHRI Бали Перри Маркус заявил, что туристическая отрасль Бали готова к наплыву гостей."
        },
        {
          "h": "Главные факты"
        },
        {
          "ul": [
            "Загрузка отелей Бадунга в пик Рождества и Нового года 2026–2027 прогнозируется на уровне 95–100%.",
            "По данным PHRI Бадунга на 7 декабря 2026 года, загрузка в начале месяца составляла около 60%.",
            "Пик ожидается с 27 декабря 2026 года по 5 января 2027 года: часть туристов приезжает заранее к Рождеству, часть — к новогодней ночи.",
            "По данным BPS, число поездок внутренних туристов на Бали в январе–октябре 2026 года выросло на 4,58% по сравнению с тем же периодом 2025 года.",
            "Перри отметил, что успех туризма нельзя измерять только числом визитов или загрузкой — важны также продолжительность пребывания, расходы на одного туриста и прямая польза для местных жителей."
          ]
        },
        {
          "h": "Что это значит для покупателей, инвесторов и владельцев земли"
        },
        {
          "p": "Бадунг, куда входят Кута, Северная Кута и Южная Кута, — центр размещения на Бали. Почти полная загрузка в пиковый сезон показывает, что спрос на проживание остаётся высоким, но показатель около 60% в начале декабря напоминает: загрузка высока не круглый год. Bali Are Property (независимое агентство с 2009 года) советует инвесторам в виллы рассчитывать доход по среднегодовым показателям, а не по пиковым, и убедиться, что у виллы есть полная лицензия на бизнес по размещению, чтобы спокойно работать, когда в сезон усиливаются проверки."
        },
        {
          "note": "Это не инвестиционная рекомендация. Доходность аренды у каждого объекта своя."
        }
      ]
    }
  },
  {
    "slug": "revisi-rtrw-denpasar-2026-2046-sawah-322-hektare",
    "date": "2026-12-14",
    "ig": {
      "stat": "322 ha",
      "statL": "sawah Denpasar disebut beralih ke non-pertanian di revisi RTRW (analisis WALHI Bali)",
      "h": "Revisi RTRW Denpasar 2026–2046 dikritik soal sawah 322 ha",
      "pts": [
        "322,92 ha (25,17%) sawah aktual dialihkan ke non-pertanian",
        "KEKAL, FRONTIER & WALHI Bali nilai konsultasi publik cacat prosedur",
        "Tuntutan: KLHS dibuka lengkap & konsultasi publik II diulang"
      ],
      "arti": "Zonasi Denpasar bisa berubah; cek KKPR dan tata ruang terbaru sebelum membeli lahan sawah untuk dibangun."
    },
    "sources": [
      {
        "t": "Balinetizen – KEKAL, FRONTIER dan WALHI Bali Kritisi Revisi RTRW Denpasar: Sawah Hilang 322 Hektar, Konsultasi Publik Dinilai Cacat Prosedur (13 Des 2026)",
        "u": "https://www.balinetizen.com/kekal-frontier-dan-walhi-bali-kritisi-revisi-rtrw-denpasar-sawah-hilang-322-hektar-konsultasi-publik-dinilai-cacat-prosedur/"
      }
    ],
    "id": {
      "tag": "Tata ruang",
      "title": "Revisi RTRW Denpasar 2026–2046 dikritik: 322 hektare sawah disebut beralih fungsi, konsultasi publik dinilai cacat prosedur",
      "summary": "Pemkot Denpasar sedang merevisi Rencana Tata Ruang Wilayah (RTRW) 2026–2046. KEKAL Bali, FRONTIER Bali, dan WALHI Bali menyebut sekitar 322 hektare sawah aktual akan beralih ke penggunaan non-pertanian.",
      "body": [
        {
          "p": "Pemerintah Kota Denpasar sedang meninjau dan merevisi RTRW untuk periode 2026–2046. Pada Sabtu, 12 Desember 2026, KEKAL Bali, FRONTIER Bali, dan WALHI Bali menggelar diskusi publik di Sumerta Kelod, Denpasar Selatan, untuk mengkritisi rancangan tersebut."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Analisis ahli geografi lingkungan WALHI Bali, Ida Bagus Arya Yoga Bharata, menemukan 322,92 hektare (25,17%) sawah aktual dialihkan ke penggunaan non-pertanian.",
            "Sebanyak 322,70 hektare (25,15%) diindikasikan menjadi lahan terbangun yang menurut WALHI dapat memperparah banjir di Denpasar.",
            "WALHI menilai dokumen KLHS (Kajian Lingkungan Hidup Strategis) tidak dapat diakses sejak awal penyusunan raperda, dan Konsultasi Publik I dan II oleh Dinas PUPR tidak mengundang perwakilan desa adat dan subak.",
            "Tiga tuntutan: membuka paket KLHS lengkap paling lambat 30 hari sebelum konsultasi berikutnya, mengulang Konsultasi Publik II dengan tabel tanggapan atas setiap masukan, dan menggelar konsultasi di wilayah terdampak.",
            "Pengkritik mengaitkan keterlibatan desa adat dan subak dengan kebijakan Gubernur Wayan Koster melindungi lahan pertanian pangan berkelanjutan (LP2B)."
          ]
        },
        {
          "h": "Artinya bagi buyer, investor, dan pemilik lahan"
        },
        {
          "p": "RTRW menentukan zona apa yang boleh dibangun di setiap bidang tanah. Revisi bisa membuka sawah untuk permukiman atau usaha, tetapi juga bisa diubah lagi bila keberatan publik diterima, dan lahan yang ditetapkan sebagai LP2B tidak boleh dialihfungsikan. Bali Are Property (agen properti independen sejak 2009) menyarankan calon buyer di Denpasar tidak berasumsi sawah pasti bisa dibangun: minta pengecekan KKPR atau informasi tata ruang resmi, jangan membayar lunas sebelum zonasi jelas, dan perhatikan juga risiko banjir di lahan rendah."
        },
        {
          "note": "Informasi ini bukan nasihat hukum. Data alih fungsi berasal dari analisis WALHI Bali; rancangan RTRW masih dapat berubah sebelum ditetapkan."
        }
      ]
    },
    "en": {
      "tag": "Spatial planning",
      "title": "Denpasar's 2026–2046 spatial plan revision criticised: 322 hectares of rice fields said to be converted, public consultation called procedurally flawed",
      "summary": "Denpasar City Government is revising its 2026–2046 Regional Spatial Plan (RTRW). KEKAL Bali, FRONTIER Bali and WALHI Bali say about 322 hectares of actual rice fields would shift to non-agricultural use.",
      "body": [
        {
          "p": "Denpasar City Government is reviewing and revising its RTRW for 2026–2046. On Saturday, 12 December 2026, KEKAL Bali, FRONTIER Bali and WALHI Bali held a public discussion in Sumerta Kelod, South Denpasar, to critique the draft."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "An analysis by WALHI Bali environmental geographer Ida Bagus Arya Yoga Bharata found 322.92 hectares (25.17%) of actual rice fields being converted to non-agricultural use.",
            "A further 322.70 hectares (25.15%) is indicated as built-up land, which WALHI says could worsen flooding in Denpasar.",
            "WALHI says the KLHS (Strategic Environmental Assessment) document was not accessible from the start of drafting, and that Public Consultations I and II run by the Public Works and Spatial Planning Office did not invite customary village (desa adat) and subak representatives.",
            "Three demands: publish the full KLHS package at least 30 days before the next consultation, repeat Public Consultation II with a response table for every input, and hold consultations in affected areas.",
            "Critics linked the involvement of customary villages and subak to Governor Wayan Koster's policy of protecting sustainable food farmland (LP2B)."
          ]
        },
        {
          "h": "What it means for buyers, investors and landowners"
        },
        {
          "p": "The RTRW determines what may be built on each plot. A revision can open rice fields to housing or business, but it can also change again if public objections are accepted, and land designated as LP2B cannot be converted. Bali Are Property (an independent agency since 2009) advises buyers in Denpasar not to assume a rice field can be built on: request a KKPR check or official spatial-planning information, do not pay in full before the zoning is clear, and also consider flood risk on low-lying land."
        },
        {
          "note": "This is not legal advice. The conversion figures come from WALHI Bali's analysis; the draft RTRW may still change before it is enacted."
        }
      ]
    },
    "ru": {
      "tag": "Зонирование",
      "title": "Пересмотр генплана Денпасара на 2026–2046 годы критикуют: 322 гектара рисовых полей могут сменить назначение, общественные консультации названы проведёнными с нарушениями",
      "summary": "Администрация Денпасара пересматривает Региональный план территориального развития (RTRW) на 2026–2046 годы. KEKAL Bali, FRONTIER Bali и WALHI Bali заявляют, что около 322 гектаров действующих рисовых полей перейдут под несельскохозяйственное использование.",
      "body": [
        {
          "p": "Администрация Денпасара проводит пересмотр RTRW на период 2026–2046 годов. В субботу, 12 декабря 2026 года, KEKAL Bali, FRONTIER Bali и WALHI Bali провели публичную дискуссию в Сумерта-Келод (Южный Денпасар) с критикой проекта."
        },
        {
          "h": "Главные факты"
        },
        {
          "ul": [
            "Анализ эколога-географа WALHI Bali Иды Багуса Арьи Йоги Бхараты показал, что 322,92 гектара (25,17%) действующих рисовых полей переводятся под несельскохозяйственное использование.",
            "Ещё 322,70 гектара (25,15%) обозначены как застраиваемые земли, что, по мнению WALHI, может усилить наводнения в Денпасаре.",
            "WALHI указывает, что документ KLHS (стратегическая экологическая оценка) был недоступен с начала подготовки проекта, а Общественные консультации I и II, проведённые Управлением общественных работ и территориального планирования, прошли без представителей традиционных деревень (desa adat) и субаков.",
            "Три требования: опубликовать полный пакет KLHS не позднее чем за 30 дней до следующей консультации, повторить Общественную консультацию II с таблицей ответов на каждое предложение и провести консультации в затронутых районах.",
            "Критики связали участие традиционных деревень и субаков с политикой губернатора Ваяна Костера по защите устойчивых сельхозземель (LP2B)."
          ]
        },
        {
          "h": "Что это значит для покупателей, инвесторов и владельцев земли"
        },
        {
          "p": "RTRW определяет, что можно строить на каждом участке. Пересмотр может открыть рисовые поля под жильё или бизнес, но может и снова измениться, если возражения общественности будут приняты, а земли со статусом LP2B переводить нельзя. Bali Are Property (независимое агентство с 2009 года) советует покупателям в Денпасаре не исходить из того, что на рисовом поле точно можно строить: запросите проверку KKPR или официальную информацию о зонировании, не платите полностью до прояснения зоны и учитывайте риск подтопления на низинных участках."
        },
        {
          "note": "Это не юридическая консультация. Данные о смене назначения земель — из анализа WALHI Bali; проект RTRW ещё может измениться до утверждения."
        }
      ]
    }
  },
  {
    "slug": "pungutan-wisatawan-asing-bali-rp368-miliar-november-2026",
    "date": "2026-12-14",
    "ig": {
      "stat": "Rp368 M",
      "statL": "penerimaan pungutan wisatawan asing Bali hingga 30 November 2026",
      "h": "Pungutan wisman Bali Rp368 miliar, kepatuhan naik 38–40%",
      "pts": [
        "Hampir setara total 2025 (Rp369 miliar); target 2026 Rp500 miliar",
        "Tingkat bayar: 32% (2024), 34,8% (2025), ±38–40% (akhir Nov 2026)",
        "Wisman 2026 sudah 6,4 juta, target 7 juta diperkirakan tercapai"
      ],
      "arti": "Pelaku akomodasi akan dilibatkan sebagai titik bayar; siapkan info pungutan bagi tamu villa Anda."
    },
    "sources": [
      {
        "t": "ANTARA Bali – Penerimaan pungutan wisatawan asing (PWA) di Bali tembus Rp368 miliar (9 Des 2026)",
        "u": "https://bali.antaranews.com/berita/421271/penerimaan-pungutan-wisatawan-asing-pwa-di-bali-tembus-rp368-miliar"
      }
    ],
    "id": {
      "tag": "Pariwisata",
      "title": "Pungutan wisatawan asing Bali tembus Rp368 miliar per akhir November 2026, kepatuhan bayar naik ke 38–40%",
      "summary": "Dinas Pariwisata Bali mencatat penerimaan pungutan wisatawan asing (PWA) lebih dari Rp368 miliar hingga 30 November 2026, hampir setara total 2025, dengan target 2026 Rp500 miliar.",
      "body": [
        {
          "p": "Kepala Dinas Pariwisata Provinsi Bali I Wayan Sumarajaya melaporkan penerimaan pungutan wisatawan asing (PWA) tahun 2026 mencapai lebih dari Rp368 miliar per 30 November 2026."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Angka ini hampir menyamai total penerimaan 2025 yang lebih dari Rp369 miliar.",
            "Tingkat kepatuhan bayar terus naik: 32% pada 2024 (penerimaan lebih dari Rp318 miliar), 34,8% pada 2025, dan diperkirakan 38–40% per akhir November 2026.",
            "Target penerimaan PWA 2026 adalah Rp500 miliar; menurut Dispar Bali masih diperlukan upaya tambahan untuk mencapainya.",
            "Sosialisasi selama ini melibatkan agen perjalanan daring (OTA), maskapai, dan konsulat, dan akan diperluas ke pelaku usaha pariwisata yang bisa menjadi titik pembayaran atau mitra.",
            "Kunjungan wisman 2026 disebut sudah 6,4 juta dan target 7 juta diperkirakan tercapai hingga akhir tahun."
          ]
        },
        {
          "h": "Artinya bagi buyer, investor, dan pemilik lahan"
        },
        {
          "p": "Kepatuhan bayar yang terus naik menunjukkan pungutan wisatawan asing makin menjadi bagian rutin perjalanan ke Bali. Karena Dispar berencana melibatkan pelaku usaha sebagai titik pembayaran, pemilik villa dan pengelola akomodasi sebaiknya bersiap memberi informasi PWA kepada tamu asing. Bali Are Property (agen properti independen sejak 2009) juga mencatat angka kunjungan wisman yang menuju target 7 juta sebagai sinyal permintaan yang stabil bagi villa sewa."
        },
        {
          "note": "Informasi ini bukan nasihat hukum atau investasi."
        }
      ]
    },
    "en": {
      "tag": "Tourism",
      "title": "Bali's foreign tourist levy tops Rp368 billion by end-November 2026, payment compliance rises to 38–40%",
      "summary": "The Bali Tourism Office recorded foreign tourist levy (PWA) receipts of more than Rp368 billion as of 30 November 2026, nearly equal to the full 2025 total, against a 2026 target of Rp500 billion.",
      "body": [
        {
          "p": "Bali Provincial Tourism Office head I Wayan Sumarajaya reported that 2026 foreign tourist levy (PWA) receipts reached more than Rp368 billion as of 30 November 2026."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "The figure nearly matches the full 2025 total of more than Rp369 billion.",
            "Payment compliance keeps rising: 32% in 2024 (receipts of more than Rp318 billion), 34.8% in 2025, and an estimated 38–40% as of late November 2026.",
            "The 2026 PWA target is Rp500 billion; according to the tourism office, more effort is needed to reach it.",
            "Outreach so far has involved online travel agents (OTAs), airlines and consulates, and will be expanded to tourism businesses that could act as payment points or partners.",
            "Foreign arrivals in 2026 are said to have reached 6.4 million, and the 7 million target is expected to be met by year-end."
          ]
        },
        {
          "h": "What it means for buyers, investors and landowners"
        },
        {
          "p": "Steadily rising compliance shows that the foreign tourist levy is becoming a routine part of travelling to Bali. Because the tourism office plans to involve businesses as payment points, villa owners and accommodation managers should be ready to inform foreign guests about the PWA. Bali Are Property (an independent agency since 2009) also sees foreign arrivals heading towards the 7 million target as a signal of stable demand for rental villas."
        },
        {
          "note": "This is not legal or investment advice."
        }
      ]
    },
    "ru": {
      "tag": "Туризм",
      "title": "Туристический сбор с иностранцев на Бали к концу ноября 2026 года превысил Rp368 млрд, уровень оплаты вырос до 38–40%",
      "summary": "Управление туризма Бали зафиксировало поступления туристического сбора с иностранцев (PWA) более Rp368 млрд на 30 ноября 2026 года — почти столько же, сколько за весь 2025 год; цель на 2026 год — Rp500 млрд.",
      "body": [
        {
          "p": "Глава Управления туризма провинции Бали И Ваян Сумараджая сообщил, что поступления туристического сбора с иностранцев (PWA) за 2026 год на 30 ноября 2026 года превысили Rp368 млрд."
        },
        {
          "h": "Главные факты"
        },
        {
          "ul": [
            "Сумма почти равна итогу 2025 года — более Rp369 млрд.",
            "Доля оплативших сбор растёт: 32% в 2024 году (поступления более Rp318 млрд), 34,8% в 2025 году и, по оценке, 38–40% на конец ноября 2026 года.",
            "Цель по PWA на 2026 год — Rp500 млрд; по словам управления туризма, для её достижения нужны дополнительные усилия.",
            "Информационная работа до сих пор велась с онлайн-турагентствами (OTA), авиакомпаниями и консульствами и будет расширена на туристический бизнес, который может стать точками оплаты или партнёрами.",
            "Число иностранных туристов в 2026 году, по данным управления, уже 6,4 млн, и цель в 7 млн, как ожидается, будет достигнута к концу года."
          ]
        },
        {
          "h": "Что это значит для покупателей, инвесторов и владельцев земли"
        },
        {
          "p": "Постоянный рост доли оплативших показывает, что туристический сбор с иностранцев становится привычной частью поездки на Бали. Поскольку управление туризма планирует привлечь бизнес в качестве точек оплаты, владельцам вилл и управляющим стоит быть готовыми информировать иностранных гостей о PWA. Bali Are Property (независимое агентство с 2009 года) также видит в приближении турпотока к цели в 7 млн сигнал стабильного спроса на арендные виллы."
        },
        {
          "note": "Это не юридическая и не инвестиционная рекомендация."
        }
      ]
    }
  },
  {
    "slug": "wisman-bali-oktober-2026-okupansi-hotel-tertinggi",
    "date": "2026-12-07",
    "ig": {
      "stat": "64,68%",
      "statL": "okupansi hotel bintang Bali Oktober 2026, tertinggi di Indonesia",
      "h": "Okupansi hotel Bali tertinggi nasional di Oktober 2026",
      "pts": [
        "608.376 kunjungan wisman di Oktober, naik 2,27% dari Oktober 2025",
        "Jan–Okt 2026: 5.845.504 wisman, hanya turun 0,80% dari 2025",
        "Australia 1,47 juta & China 500 ribu, sama-sama naik di atas 7%"
      ],
      "arti": "Permintaan kamar tetap kuat; hitung target sewa villa dengan data okupansi resmi, bukan janji brosur."
    },
    "sources": [
      {
        "t": "ANTARA Bali – BPS Bali prakirakan kedatangan wisman 2026 tak beda jauh dari 2025 (1 Des 2026)",
        "u": "https://bali.antaranews.com/berita/420487/bps-bali-prakirakan-kedatangan-wisman-2026-tak-beda-jauh-dari-2025"
      },
      {
        "t": "Info Denpasar (ANTARA) – BPS catat Bali dan Bengkulu pimpin tingkat hunian hotel berbintang (1 Des 2026)",
        "u": "https://www.infodenpasar.id/news/bps-catat-bali-dan-bengkulu-pimpin-tingkat-hunian-hotel-berbintang/"
      },
      {
        "t": "BPS – Oktober 2026: kunjungan wisman 1,33 juta, TPK hotel bintang 53,84 persen (1 Des 2026)",
        "u": "https://www.bps.go.id/id/pressrelease/2026/12/01/169651/oktober-2026--kunjungan-wisman-di-indonesia-mencapai-1-33-juta-kunjungan--jumlah-perjalanan-wisnus-98-95-juta--jumlah-perjalanan-wisnas-713-58-ribu--dan-tingkat-penghunian-kamar--tpk--di-hotel-bintang-53-84-persen-.html"
      }
    ],
    "id": {
      "tag": "Pasar hotel",
      "title": "Okupansi hotel bintang Bali 64,68% di Oktober 2026, tertinggi nasional; wisman Januari–Oktober nyaris setara 2025",
      "summary": "BPS mencatat 608.376 kunjungan wisman langsung ke Bali pada Oktober 2026 (naik 2,27% dibanding Oktober 2025) dan tingkat penghunian kamar hotel bintang 64,68%, tertinggi di Indonesia.",
      "body": [
        {
          "p": "Badan Pusat Statistik (BPS) merilis data pariwisata Oktober 2026 pada 1 Desember 2026. Untuk Bali, angkanya menunjukkan permintaan yang tetap kuat menjelang musim liburan akhir tahun."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Kunjungan wisman langsung ke Bali pada Oktober 2026: 608.376, turun 6,43% dari September, tetapi naik 2,27% dibanding Oktober 2025.",
            "Kumulatif Januari–Oktober 2026: 5.845.504 kunjungan, turun tipis 0,80% dari 5.892.722 pada periode yang sama 2025.",
            "Pasar terbesar Januari–Oktober: Australia 1.469.497 (naik 7,77%), China 500.322 (naik 7,33%), India 435.665 (turun 7,16%), Inggris 256.656, dan Prancis 237.011.",
            "Tingkat penghunian kamar (TPK) hotel bintang Bali pada Oktober 2026 mencapai 64,68%, tertinggi di antara semua provinsi, di atas Bengkulu (62,68%) dan DKI Jakarta (60,32%). Rata-rata nasional 53,84%.",
            "Kepala BPS Bali Agus Gede Hendrayana Hermawan berharap November dan Desember tumbuh dibanding tahun lalu agar total 2026 minimal menyamai 2025, sekitar 6,9 juta kunjungan."
          ]
        },
        {
          "h": "Artinya bagi buyer, investor, dan pemilik lahan"
        },
        {
          "p": "Meski jumlah wisman tahun ini relatif datar, okupansi hotel bintang Bali tetap yang tertinggi di Indonesia, dan pasar Australia serta China tumbuh. Bagi investor villa sewa, ini sinyal bahwa permintaan menginap masih sehat, tetapi persaingan antar-akomodasi juga ketat. Bali Are Property (agen independen sejak 2009) menyarankan calon buyer menghitung proyeksi sewa dengan angka okupansi yang wajar dan data resmi seperti BPS, bukan asumsi okupansi tinggi sepanjang tahun, serta memastikan villa memiliki izin usaha akomodasi yang lengkap."
        },
        {
          "note": "Informasi ini bukan nasihat investasi. Kinerja sewa setiap properti berbeda tergantung lokasi, harga, dan pengelolaan."
        }
      ]
    },
    "en": {
      "tag": "Hotel market",
      "title": "Bali star-hotel occupancy hits 64.68% in October 2026, highest in Indonesia; January–October arrivals almost level with 2025",
      "summary": "Statistics Indonesia (BPS) recorded 608,376 direct foreign visits to Bali in October 2026 (up 2.27% on October 2025) and a star-hotel room occupancy rate of 64.68%, the highest in Indonesia.",
      "body": [
        {
          "p": "Statistics Indonesia (BPS) released its October 2026 tourism data on 1 December 2026. For Bali, the figures show demand holding up well ahead of the year-end holiday season."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "Direct foreign visits to Bali in October 2026: 608,376, down 6.43% from September but up 2.27% on October 2025.",
            "January–October 2026 cumulative: 5,845,504 visits, a slight 0.80% decline from 5,892,722 in the same period of 2025.",
            "Largest markets January–October: Australia 1,469,497 (up 7.77%), China 500,322 (up 7.33%), India 435,665 (down 7.16%), the UK 256,656 and France 237,011.",
            "Bali's star-hotel room occupancy rate (TPK) in October 2026 reached 64.68%, the highest of all provinces, ahead of Bengkulu (62.68%) and DKI Jakarta (60.32%). The national average was 53.84%.",
            "BPS Bali head Agus Gede Hendrayana Hermawan hopes November and December will grow year on year so that 2026 at least matches 2025, at around 6.9 million visits."
          ]
        },
        {
          "h": "What it means for buyers, investors and landowners"
        },
        {
          "p": "Although foreign arrivals are roughly flat this year, Bali's star-hotel occupancy remains the highest in Indonesia, and the Australian and Chinese markets are growing. For rental-villa investors this signals that demand for stays is still healthy, but competition between accommodations is also tight. Bali Are Property (an independent agency since 2009) advises buyers to model rental returns with realistic occupancy and official data such as BPS, not an assumption of high occupancy all year, and to make sure the villa holds a complete accommodation business licence."
        },
        {
          "note": "This is not investment advice. Rental performance differs for each property depending on location, price and management."
        }
      ]
    },
    "ru": {
      "tag": "Гостиничный рынок",
      "title": "Загрузка звёздных отелей Бали в октябре 2026 года — 64,68%, самая высокая в Индонезии; турпоток за январь–октябрь почти на уровне 2025 года",
      "summary": "Статистическое управление Индонезии (BPS) зафиксировало 608 376 прямых визитов иностранных туристов на Бали в октябре 2026 года (на 2,27% больше, чем в октябре 2025-го) и загрузку звёздных отелей 64,68% — самую высокую в Индонезии.",
      "body": [
        {
          "p": "Статистическое управление Индонезии (BPS) опубликовало туристические данные за октябрь 2026 года 1 декабря 2026 года. По Бали цифры показывают, что спрос остаётся устойчивым перед сезоном новогодних праздников."
        },
        {
          "h": "Главные факты"
        },
        {
          "ul": [
            "Прямые визиты иностранных туристов на Бали в октябре 2026 года: 608 376 — на 6,43% меньше, чем в сентябре, но на 2,27% больше, чем в октябре 2025 года.",
            "За январь–октябрь 2026 года: 5 845 504 визита — небольшое снижение на 0,80% по сравнению с 5 892 722 за тот же период 2025 года.",
            "Крупнейшие рынки за январь–октябрь: Австралия 1 469 497 (рост 7,77%), Китай 500 322 (рост 7,33%), Индия 435 665 (снижение 7,16%), Великобритания 256 656 и Франция 237 011.",
            "Загрузка номеров (TPK) звёздных отелей Бали в октябре 2026 года достигла 64,68% — максимум среди всех провинций, выше Бенгкулу (62,68%) и Джакарты (60,32%). Средний показатель по стране — 53,84%.",
            "Глава BPS Бали Агус Геде Хендраяна Хермаван надеется на рост в ноябре и декабре в годовом выражении, чтобы итог 2026 года как минимум сравнялся с 2025-м — около 6,9 млн визитов."
          ]
        },
        {
          "h": "Что это значит для покупателей, инвесторов и владельцев земли"
        },
        {
          "p": "Хотя турпоток в этом году примерно на уровне прошлого, загрузка звёздных отелей Бали остаётся самой высокой в Индонезии, а австралийский и китайский рынки растут. Для инвесторов в арендные виллы это сигнал, что спрос на проживание по-прежнему здоровый, но и конкуренция между объектами размещения высокая. Bali Are Property (независимое агентство с 2009 года) советует рассчитывать доходность аренды с реалистичной загрузкой и по официальным данным, например BPS, а не исходя из высокой загрузки круглый год, а также убедиться, что у виллы есть полная лицензия на бизнес по размещению."
        },
        {
          "note": "Это не инвестиционная рекомендация. Доходность аренды у каждого объекта своя и зависит от локации, цены и управления."
        }
      ]
    }
  },
  {
    "slug": "penertiban-galian-c-karangasem-harga-pasir-naik",
    "date": "2026-12-07",
    "ig": {
      "stat": "Rp1 juta",
      "statL": "harga pasir per truk di galian Karangasem, sebelumnya ±Rp800 ribu",
      "h": "Galian C Karangasem ditertibkan, harga pasir & batu naik",
      "pts": [
        "Batu naik dari Rp1,1 juta jadi Rp1,3 juta per truk di lokasi galian",
        "±250 truk antre di satu galian, muat bisa menunggu sampai 3 hari",
        "Pemprov terbitkan 17 izin galian C baru: Selat, Bebandem, dan Kubu"
      ],
      "arti": "Bangun atau beli villa inden? Cek klausul harga material dan jadwal serah terima di kontrak."
    },
    "sources": [
      {
        "t": "IDN Times Bali – Angkutan Galian C di Karangasem Tersendat, Harga Pasir Naik (4 Des 2026)",
        "u": "https://bali.idntimes.com/news/bali/harga-pasir-naik-gara-gara-antrean-galian-c-karangasem-00-ttspd-6pqgz2"
      },
      {
        "t": "IDN Times Bali – Galian C di Karangasem Ditutup, Ratusan Sopir Truk Desak Solusi (4 Des 2026)",
        "u": "https://bali.idntimes.com/news/bali/galian-c-di-karangasem-ditutup-ratusan-sopir-truk-desak-solusi-00-ttspd-5d55h2"
      },
      {
        "t": "Bali Tribune – Galian C Ilegal Ditutup, Ratusan Sopir Truk Geruduk DPRD Karangasem (6 Des 2026)",
        "u": "https://balitribune.co.id/content/galian-c-ilegal-ditutup-ratusan-sopir-truk-geruduk-dprd-karangasem"
      },
      {
        "t": "Warta Bali – Isu Penertiban Galian C di Karangasem Picu Lonjakan Harga dan Antrean Panjang (3 Des 2026)",
        "u": "https://wartabalionline.com/2026/12/03/isu-penertiban-galian-c-di-karangasem-picu-lonjakan-harga-dan-antrean-panjang/"
      }
    ],
    "id": {
      "tag": "Biaya konstruksi",
      "title": "Penertiban galian C di Karangasem: truk antre berhari-hari, harga pasir dan batu naik",
      "summary": "Penertiban tambang pasir dan batu (galian C) tak berizin di Karangasem membuat ratusan truk antre di tambang berizin dan harga pasir di lokasi galian naik dari sekitar Rp800 ribu menjadi Rp1 juta per truk.",
      "body": [
        {
          "p": "Penertiban galian C (tambang pasir dan batu) di Kabupaten Karangasem pada akhir November hingga awal Desember 2026 mulai terasa pada rantai pasok material bangunan. Media lokal menyebut perlambatan ini berpotensi mengganggu pasokan untuk proyek konstruksi."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Sebagian besar lokasi galian ditutup karena masalah perizinan dan aktivitasnya terhenti hampir sebulan. Penutupan dilakukan aparat penegak hukum di sejumlah tambang di Kecamatan Selat, Bebandem, dan Kubu.",
            "Harga pasir di lokasi galian naik dari sekitar Rp800 ribu menjadi Rp1 juta per truk, dan batu dari Rp1,1 juta menjadi Rp1,3 juta per truk. Seorang sopir menyebut pasir dijual ke konsumen lebih dari Rp2 juta per truk.",
            "Di satu galian sekitar 250 truk mengantre. Sopir yang biasanya dua kali angkut sehari kini bisa menunggu hingga tiga hari untuk sekali muat.",
            "Tambang berizin disebut hanya mampu melayani sekitar 50 truk per hari, sementara lebih dari 130 truk mengantre. Pemprov Bali baru menerbitkan 17 izin galian C baru di Karangasem: 4 di Selat, 4 di Bebandem, dan 9 di Kubu.",
            "Pada 4 Desember 2026 sekitar 200 sopir dan pengusaha mendatangi DPRD Karangasem meminta percepatan izin bagi usaha yang memenuhi syarat. Ketua DPRD I Wayan Suastika berjanji berkoordinasi dengan instansi terkait dan pemprov."
          ]
        },
        {
          "h": "Artinya bagi buyer, investor, dan pemilik lahan"
        },
        {
          "p": "Pasir dan batu adalah bahan dasar hampir semua bangunan, sehingga kenaikan harga dan antrean bisa menambah biaya dan memperlambat proyek villa maupun rumah. Bali Are Property (agen independen sejak 2009) menyarankan pemilik lahan yang akan membangun meminta penawaran kontraktor yang mencantumkan masa berlaku harga, dan buyer villa inden (off-plan) memeriksa klausul kenaikan harga material, jadwal serah terima, serta sanksi keterlambatan di kontrak sebelum membayar uang muka."
        }
      ]
    },
    "en": {
      "tag": "Construction costs",
      "title": "Quarry crackdown in Karangasem: trucks queue for days as sand and stone prices rise",
      "summary": "Enforcement against unlicensed sand and stone quarries (galian C) in Karangasem has left hundreds of trucks queuing at licensed pits, and the pit price of sand has risen from about Rp800,000 to Rp1 million per truckload.",
      "body": [
        {
          "p": "Enforcement against galian C quarries (sand and stone mining) in Karangasem Regency from late November to early December 2026 is starting to be felt in the building-materials supply chain. Local media say the slowdown could disrupt supply for construction projects."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "Most quarry sites have been closed over permit problems, with activity halted for almost a month. The closures were carried out by law enforcement officers at a number of mines in Selat, Bebandem and Kubu districts.",
            "The pit price of sand has risen from about Rp800,000 to Rp1 million per truckload, and stone from Rp1.1 million to Rp1.3 million per truckload. One driver said sand sells to customers for more than Rp2 million per truckload.",
            "About 250 trucks were queuing at one quarry. Drivers who used to make two runs a day can now wait up to three days for a single load.",
            "Licensed mines can reportedly serve only about 50 trucks a day, while more than 130 trucks are queuing. The Bali provincial government recently issued 17 new galian C permits in Karangasem: 4 in Selat, 4 in Bebandem and 9 in Kubu.",
            "On 4 December 2026 about 200 drivers and operators went to the Karangasem regional council (DPRD) to ask for faster permits for businesses that meet the requirements. Council chairman I Wayan Suastika promised to coordinate with the relevant agencies and the provincial government."
          ]
        },
        {
          "h": "What it means for buyers, investors and landowners"
        },
        {
          "p": "Sand and stone go into almost every building, so higher prices and queues can add cost and slow down villa and house projects. Bali Are Property (an independent agency since 2009) advises landowners planning to build to ask for contractor quotes that state how long the price is valid, and off-plan villa buyers to check the material price-escalation clause, the handover schedule and late-delivery penalties in the contract before paying a deposit."
        }
      ]
    },
    "ru": {
      "tag": "Стоимость строительства",
      "title": "Проверка карьеров в Карангасеме: грузовики стоят в очередях по несколько дней, песок и камень дорожают",
      "summary": "Меры против нелицензированных карьеров песка и камня (galian C) в Карангасеме привели к очередям из сотен грузовиков у лицензированных карьеров, а цена песка на карьере выросла примерно с 800 тыс. до 1 млн рупий за грузовик.",
      "body": [
        {
          "p": "Меры против карьеров galian C (добыча песка и камня) в округе Карангасем с конца ноября по начало декабря 2026 года начинают сказываться на цепочке поставок стройматериалов. Местные СМИ пишут, что замедление может нарушить снабжение строительных проектов."
        },
        {
          "h": "Главные факты"
        },
        {
          "ul": [
            "Большинство карьеров закрыто из-за проблем с разрешениями, работа стоит почти месяц. Закрытие провели правоохранительные органы на ряде карьеров в районах Селат, Бебандем и Кубу.",
            "Цена песка на карьере выросла примерно с 800 тыс. до 1 млн рупий за грузовик, камня — с 1,1 млн до 1,3 млн рупий. По словам одного водителя, покупателям песок продают дороже 2 млн рупий за грузовик.",
            "У одного карьера в очереди стояли около 250 грузовиков. Водители, которые раньше делали два рейса в день, теперь могут ждать одну загрузку до трёх дней.",
            "По имеющимся данным, лицензированные карьеры обслуживают лишь около 50 грузовиков в день, тогда как в очереди более 130. Правительство провинции Бали недавно выдало 17 новых разрешений galian C в Карангасеме: 4 в Селате, 4 в Бебандеме и 9 в Кубу.",
            "4 декабря 2026 года около 200 водителей и предпринимателей пришли в региональный парламент (DPRD) Карангасема с просьбой ускорить выдачу разрешений тем, кто соответствует требованиям. Председатель DPRD И Ваян Суастика пообещал согласовать вопрос с профильными ведомствами и правительством провинции."
          ]
        },
        {
          "h": "Что это значит для покупателей, инвесторов и владельцев земли"
        },
        {
          "p": "Песок и камень нужны почти в любом здании, поэтому рост цен и очереди могут удорожить и замедлить строительство вилл и домов. Bali Are Property (независимое агентство с 2009 года) советует владельцам земли, которые планируют строиться, запрашивать у подрядчиков сметы с указанным сроком действия цены, а покупателям вилл на этапе строительства (off-plan) — до внесения задатка проверить в договоре условие о росте цен на материалы, график передачи объекта и штрафы за задержку."
        }
      ]
    }
  },
  {
    "slug": "dprd-bali-panggil-17-usaha-akomodasi-izin-bisama",
    "date": "2026-12-07",
    "ig": {
      "stat": "17 usaha",
      "statL": "akomodasi dipanggil Komisi I DPRD Bali; hanya 10 hadir, banyak izin belum lengkap",
      "h": "DPRD Bali panggil 17 villa & hotel soal izin dan tata ruang",
      "pts": [
        "Rapat Komisi I DPRD Bali, 2 Des 2026, lanjutan temuan Pansus TRAP",
        "Sanksi bisa cabut izin, hentikan kegiatan, sampai pembongkaran",
        "Punya izin tapi langgar bisama kawasan suci tetap bisa dicabut"
      ],
      "arti": "Sebelum beli villa, cek PBG, PKKPR, jarak dari pura & sempadan, serta izin usaha akomodasinya."
    },
    "sources": [
      {
        "t": "Bali Post – Belasan Manajemen Usaha Pariwisata Dipanggil Komisi I DPRD Bali, Hanya 10 Hadir (2 Des 2026)",
        "u": "https://www.balipost.com/news/2026/12/02/601690/Belasan-Manajemen-Usaha-Pariwisata-Dipanggil...html"
      },
      {
        "t": "Warta Bali – Sejumlah Manajemen Vila Akui Belum Kantongi Izin, Ada yang Langgar Bisama Kawasan Suci (2 Des 2026)",
        "u": "https://wartabalionline.com/2026/12/02/sejumlah-manajemen-vila-akui-belum-kantongi-izin-ada-yang-langgar-bisama-kawasan-suci/"
      }
    ],
    "id": {
      "tag": "Regulasi",
      "title": "DPRD Bali panggil 17 usaha akomodasi soal izin dan tata ruang, sebagian akui belum berizin",
      "summary": "Komisi I DPRD Bali pada 2 Desember 2026 memanggil 17 manajemen villa, hotel, dan usaha wisata yang diduga melanggar tata ruang dan perizinan. Hanya 10 yang hadir, dan sebagian besar mengaku izinnya belum lengkap.",
      "body": [
        {
          "p": "Komisi I DPRD Bali menggelar rapat dengar pendapat pada Rabu, 2 Desember 2026, untuk menindaklanjuti temuan Pansus Tata Ruang, Aset, dan Perizinan (Pansus TRAP). Sebanyak 17 manajemen akomodasi dan usaha wisata dipanggil, tetapi hanya 10 yang datang."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Sebagian besar yang hadir mengaku izinnya belum lengkap atau masih diproses. Villa Mandala (enam kamar) tidak bisa menunjukkan bukti pengajuan izin, sedangkan Villa Imposible mengaku belum memiliki izin; dewan mempertanyakan kemungkinan nama warga lokal dipakai sebagai nominee untuk usaha yang dikendalikan orang asing.",
            "Villa Wangen berstatus PMA dengan NIB dan PKKPR, berdiri di lahan milik pura yang disewa investor Prancis, dan lokasinya dekat tebing serta sempadan pantai sehingga perlu dikaji lagi.",
            "Oceanic Geger memiliki NIB, klasifikasi hotel bintang, dan PKKPR, tetapi diduga terbentur bisama kawasan suci karena jaraknya dari Pura Dang Kahyangan disebut kurang dari tiga kilometer. Wakil Ketua Komisi I Dewa Nyoman Rai meminta penindakan, termasuk kemungkinan pembongkaran, dan pejabat penerbit izin akan dipanggil.",
            "Anggota dewan menegaskan sanksi bisa berupa evaluasi atau pencabutan izin, penghentian kegiatan, hingga pembongkaran, dan sebagian pelanggaran berimplikasi pidana. Usaha yang sudah berizin tetapi melanggar bisama juga tetap bisa dicabut izinnya.",
            "Komisi I menyatakan tidak anti investor, tetapi pembangunan dan alat berat tidak boleh masuk sebelum izin selesai."
          ]
        },
        {
          "h": "Artinya bagi buyer, investor, dan pemilik lahan"
        },
        {
          "p": "Kasus ini menunjukkan bahwa memegang NIB atau PKKPR saja belum tentu aman bila lokasi melanggar tata ruang, sempadan, atau aturan kawasan suci. Bali Are Property (agen independen sejak 2009) menyarankan calon buyer villa memeriksa sertifikat atas nama penjual, PKKPR, PBG/SLF, jarak dari pura, tebing, dan pantai, serta izin usaha akomodasi bila villa akan disewakan, dan menghindari skema nominee."
        },
        {
          "note": "Informasi ini bukan nasihat hukum. Konsultasikan dengan notaris/PPAT atau konsultan hukum untuk kasus Anda."
        }
      ]
    },
    "en": {
      "tag": "Regulation",
      "title": "Bali provincial council summons 17 accommodation businesses over permits and zoning; some admit they are unlicensed",
      "summary": "On 2 December 2026 Commission I of the Bali provincial council (DPRD Bali) summoned 17 villa, hotel and tourism businesses suspected of zoning and permit violations. Only 10 attended, and most admitted their permits were incomplete.",
      "body": [
        {
          "p": "Commission I of DPRD Bali held a public hearing on Wednesday, 2 December 2026, to follow up on findings by the Special Committee on Spatial Planning, Assets and Permits (Pansus TRAP). Seventeen accommodation and tourism management teams were summoned, but only 10 came."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "Most of those present admitted their permits were incomplete or still being processed. Villa Mandala (six rooms) could not show proof of a permit application, while Villa Imposible admitted it has no permit; council members questioned whether a local resident's name may be used as a nominee for a business controlled by a foreigner.",
            "Villa Wangen is a foreign-investment company (PMA) with an NIB business ID and a PKKPR spatial approval, stands on temple-owned land leased to a French investor, and sits near a cliff and the coastal setback, so its location needs further review.",
            "Oceanic Geger holds an NIB, a star-hotel classification and a PKKPR, but is allegedly blocked by the sacred-area rule (bisama) because its distance from a Dang Kahyangan temple is said to be under three kilometres. Commission I deputy chair Dewa Nyoman Rai called for enforcement, possibly including demolition, and said the officials who issued the permits will be summoned.",
            "Council members stressed that sanctions can include evaluation or revocation of permits, a halt to activities and demolition, and that some violations carry criminal implications. A business that holds permits but violates the bisama can still lose them.",
            "Commission I said it is not against investors, but construction and heavy equipment must not start before permits are complete."
          ]
        },
        {
          "h": "What it means for buyers, investors and landowners"
        },
        {
          "p": "The case shows that holding an NIB or PKKPR alone is not necessarily safe if the location breaches zoning, setbacks or sacred-area rules. Bali Are Property (an independent agency since 2009) advises villa buyers to check that the certificate is in the seller's name, the PKKPR, the PBG/SLF building approvals, the distance from temples, cliffs and the beach, and the accommodation business licence if the villa will be rented out, and to avoid nominee arrangements."
        },
        {
          "note": "This is not legal advice. Consult a notary/PPAT or a legal adviser about your own case."
        }
      ]
    },
    "ru": {
      "tag": "Регулирование",
      "title": "Парламент Бали вызвал 17 объектов размещения из-за разрешений и зонирования; часть признала, что работает без лицензий",
      "summary": "2 декабря 2026 года Комиссия I парламента провинции Бали (DPRD Bali) вызвала 17 вилл, отелей и туристических объектов, подозреваемых в нарушении зонирования и порядка выдачи разрешений. Пришли только 10, и большинство признали, что разрешения у них неполные.",
      "body": [
        {
          "p": "Комиссия I DPRD Бали в среду, 2 декабря 2026 года, провела публичные слушания по итогам проверок Специального комитета по пространственному планированию, активам и разрешениям (Pansus TRAP). Были вызваны 17 управляющих команд объектов размещения и туристического бизнеса, но пришли только 10."
        },
        {
          "h": "Главные факты"
        },
        {
          "ul": [
            "Большинство присутствующих признали, что их разрешения неполные или ещё оформляются. Villa Mandala (шесть номеров) не смогла показать подтверждение подачи заявки, а Villa Imposible признала, что разрешения у неё нет; депутаты задались вопросом, не используется ли имя местного жителя как номинальное (nominee) для бизнеса, который контролирует иностранец.",
            "Villa Wangen — компания с иностранным капиталом (PMA) с регистрационным номером NIB и пространственным согласованием PKKPR; она стоит на земле, принадлежащей храму и арендованной французским инвестором, рядом с обрывом и прибрежной охранной зоной, поэтому её расположение требует дополнительной проверки.",
            "У Oceanic Geger есть NIB, классификация звёздного отеля и PKKPR, но объект, предположительно, нарушает правило о священных зонах (bisama): расстояние до храма Данг Кахьянган, по имеющимся данным, меньше трёх километров. Заместитель председателя Комиссии I Дева Ньоман Рай потребовал принять меры вплоть до сноса и заявил, что чиновников, выдавших разрешения, тоже вызовут.",
            "Депутаты подчеркнули, что санкции могут включать пересмотр или отзыв разрешений, остановку деятельности и снос, а часть нарушений влечёт уголовную ответственность. Даже при наличии разрешений нарушение bisama может привести к их отзыву.",
            "Комиссия I заявила, что не против инвесторов, но строительство и заезд тяжёлой техники до получения разрешений недопустимы."
          ]
        },
        {
          "h": "Что это значит для покупателей, инвесторов и владельцев земли"
        },
        {
          "p": "Этот случай показывает, что одного NIB или PKKPR недостаточно, если участок нарушает зонирование, охранные зоны или правила священных территорий. Bali Are Property (независимое агентство с 2009 года) советует покупателям вилл проверять, что сертификат оформлен на продавца, наличие PKKPR, разрешений PBG/SLF, расстояние до храмов, обрывов и пляжа, а также лицензию на бизнес по размещению, если виллу планируется сдавать, и избегать номинальных схем."
        },
        {
          "note": "Это не юридическая консультация. По своему случаю обратитесь к нотариусу/PPAT или юристу."
        }
      ]
    }
  },
  {
    "slug": "harga-tanah-tabanan-rp1-juta-rumah-subsidi",
    "date": "2026-12-07",
    "ig": {
      "stat": "Rp1 jt/m²",
      "statL": "harga tanah di sebagian wilayah Tabanan, ideal untuk rumah subsidi ±Rp500 ribu",
      "h": "Tanah Tabanan tembus Rp1 juta/m², rumah subsidi terancam",
      "pts": [
        "Rumah subsidi Rp185 juta (tipe 27, tanah 60 m²), unit subsidi habis",
        "Developer beralih ke rumah komersial Rp300–500 juta",
        "Realisasi rumah subsidi Bali 2026: 1.040 unit, 106% dari target"
      ],
      "arti": "Lahan di koridor Tabanan terus naik; cek zona & akses jalan sebelum membeli tanah untuk dikembangkan."
    },
    "sources": [
      {
        "t": "Bali Post – Harga Tanah Tembus Rp1 Juta per Meter Persegi, Rumah Subsidi Tabanan Terancam Mandek (6 Des 2026)",
        "u": "https://www.balipost.com/news/2026/12/06/602811/Harga-Tanah-Tembus-Rp1-Juta...html"
      }
    ],
    "id": {
      "tag": "Harga tanah",
      "title": "Harga tanah di Tabanan tembus Rp1 juta per m², developer: rumah subsidi terancam mandek di 2027",
      "summary": "Harga tanah di sebagian wilayah Tabanan sudah mencapai Rp1 juta per meter persegi, dua kali batas ideal untuk rumah subsidi. Developer mulai beralih ke rumah komersial Rp300–500 juta.",
      "body": [
        {
          "p": "Kenaikan harga tanah di Tabanan mulai menekan pembangunan rumah subsidi. Hal ini disampaikan I Gede Suardita, direktur PT Bumi Cempaka Asri (BCA Land) dan mantan Ketua REI Bali, pada Jumat, 4 Desember 2026."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Harga tanah di sebagian wilayah Tabanan sudah mencapai Rp1 juta per m², sedangkan menurut Suardita batas ideal untuk rumah subsidi sekitar Rp500 ribu per m².",
            "Rumah subsidi dijual Rp185 juta per unit (tipe 27, tanah 60 m²). Proyek BCA Land di Kerambitan seluas sekitar 7 hektare direncanakan 700 unit (500 subsidi dan 200 komersial), dan seluruh unit subsidinya sudah terjual.",
            "Tanpa penyesuaian kebijakan, developer akan sulit melanjutkan pembangunan rumah subsidi pada 2027 dan mulai beralih ke rumah komersial seharga Rp300–500 juta. Pembangunan masih memungkinkan di Buleleng, Karangasem, dan Jembrana yang harga tanahnya lebih murah.",
            "Menurut Komisioner BP Tapera Heru Pudyo Nugroho, realisasi rumah subsidi di Bali pada 2026 mencapai 1.040 unit atau 106% dari target 981 unit. Data BPS Maret 2026 mencatat sekitar 131.000 keluarga di Bali belum memiliki rumah.",
            "Skema FLPP 2026 memberikan uang muka 1% dan bunga tetap 5% per tahun; skema 2027 masih dibahas dengan kementerian terkait."
          ]
        },
        {
          "h": "Artinya bagi buyer, investor, dan pemilik lahan"
        },
        {
          "p": "Harga tanah Rp1 juta per m² di Tabanan menunjukkan tekanan harga lahan sudah merambat jauh dari Badung. Bagi pemilik lahan di Tabanan, ini sinyal nilai tanah yang terus naik; bagi investor dan developer, margin proyek rumah murah makin tipis sehingga segmen rumah komersial dan villa lebih banyak dilirik. Bali Are Property (agen independen sejak 2009) menyarankan pembeli tanah untuk dikembangkan memeriksa zona (bukan LP2B/sawah dilindungi), akses jalan, dan ketersediaan air sebelum membeli."
        }
      ]
    },
    "en": {
      "tag": "Land prices",
      "title": "Land in Tabanan reaches Rp1 million per m²; developer warns subsidised housing may stall in 2027",
      "summary": "Land in parts of Tabanan has reached Rp1 million per square metre, double the ideal ceiling for subsidised housing. Developers are starting to switch to commercial homes priced at Rp300–500 million.",
      "body": [
        {
          "p": "Rising land prices in Tabanan are starting to squeeze subsidised housing. This was said by I Gede Suardita, director of PT Bumi Cempaka Asri (BCA Land) and a former chair of REI Bali (the developers' association), on Friday, 4 December 2026."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "Land in parts of Tabanan has reached Rp1 million per m², while according to Suardita the ideal ceiling for subsidised housing is about Rp500,000 per m².",
            "Subsidised homes sell for Rp185 million per unit (type 27 house on 60 m² of land). BCA Land's project in Kerambitan covers about 7 hectares and is planned for 700 units (500 subsidised and 200 commercial), and all subsidised units have sold out.",
            "Without policy adjustments, developers will struggle to keep building subsidised homes in 2027 and are starting to switch to commercial homes priced at Rp300–500 million. Building is still feasible in Buleleng, Karangasem and Jembrana, where land is cheaper.",
            "According to BP Tapera commissioner Heru Pudyo Nugroho, Bali recorded 1,040 subsidised home disbursements in 2026, or 106% of the 981-unit target. BPS data from March 2026 show about 131,000 families in Bali without a home.",
            "The 2026 FLPP scheme offers a 1% down payment and a fixed 5% annual interest rate; the 2027 scheme is still being discussed with the relevant ministries."
          ]
        },
        {
          "h": "What it means for buyers, investors and landowners"
        },
        {
          "p": "Land at Rp1 million per m² in Tabanan shows that land-price pressure has spread well beyond Badung. For landowners in Tabanan it signals steadily rising land values; for investors and developers, margins on low-cost housing are getting thinner, so commercial homes and villas attract more interest. Bali Are Property (an independent agency since 2009) advises anyone buying land to develop to check the zoning (not LP2B protected farmland), road access and water availability before buying."
        }
      ]
    },
    "ru": {
      "tag": "Цены на землю",
      "title": "Земля в Табанане подорожала до 1 млн рупий за м²; девелопер предупреждает, что субсидируемое жильё может остановиться в 2027 году",
      "summary": "В части районов Табанана земля стоит уже 1 млн рупий за квадратный метр — вдвое выше идеального предела для субсидируемого жилья. Девелоперы начинают переходить на коммерческие дома стоимостью 300–500 млн рупий.",
      "body": [
        {
          "p": "Рост цен на землю в Табанане начинает сдерживать строительство субсидируемого жилья. Об этом в пятницу, 4 декабря 2026 года, заявил И Геде Суардита, директор PT Bumi Cempaka Asri (BCA Land) и бывший председатель REI Bali (ассоциации девелоперов)."
        },
        {
          "h": "Главные факты"
        },
        {
          "ul": [
            "В части районов Табанана земля стоит уже 1 млн рупий за м², тогда как, по словам Суардиты, идеальный предел для субсидируемого жилья — около 500 тыс. рупий за м².",
            "Субсидируемые дома продаются по 185 млн рупий за единицу (дом типа 27 на участке 60 м²). Проект BCA Land в Керамбитане площадью около 7 гектаров рассчитан на 700 домов (500 субсидируемых и 200 коммерческих), и все субсидируемые дома уже проданы.",
            "Без корректировки политики девелоперам будет трудно продолжать строить субсидируемое жильё в 2027 году, и они начинают переходить на коммерческие дома за 300–500 млн рупий. Строить ещё можно в Булеленге, Карангасеме и Джембране, где земля дешевле.",
            "По данным члена комиссии BP Tapera Херу Пудьо Нугрохо, в 2026 году на Бали выдано 1040 субсидируемых ипотек, или 106% от плана в 981 единицу. По данным BPS за март 2026 года, около 131 000 семей на Бали не имеют собственного жилья.",
            "Программа FLPP 2026 года предусматривает первый взнос 1% и фиксированную ставку 5% годовых; схема на 2027 год ещё обсуждается с профильными министерствами."
          ]
        },
        {
          "h": "Что это значит для покупателей, инвесторов и владельцев земли"
        },
        {
          "p": "Цена 1 млн рупий за м² в Табанане показывает, что давление на стоимость земли распространилось далеко за пределы Бадунга. Для владельцев земли в Табанане это сигнал продолжающегося роста стоимости участков; для инвесторов и девелоперов маржа на доступном жилье сокращается, поэтому больше интереса вызывают коммерческие дома и виллы. Bali Are Property (независимое агентство с 2009 года) советует покупателям земли под застройку до сделки проверить зонирование (не охраняемые сельхозземли LP2B), подъездную дорогу и наличие воды."
        }
      ]
    }
  },
  {
    "slug": "masterplan-banjir-tukad-mati-seminyak-legian",
    "date": "2026-12-07",
    "ig": {
      "stat": "6 langkah",
      "statL": "pengendalian banjir DAS Tukad Mati dalam masterplan BWS Bali Penida",
      "h": "Masterplan banjir Tukad Mati: Seminyak & Legian jadi sorotan",
      "pts": [
        "Sosialisasi di Kantor Camat Kuta, Selasa 1 Desember 2026",
        "Kolam retensi di Gunung Soputan & area Sentral Parkir Kuta",
        "Juga parapet, normalisasi sungai, waduk muara & peringatan dini"
      ],
      "arti": "Beli properti di Kuta–Seminyak? Tanyakan riwayat genangan dan cek elevasi lahan saat survei musim hujan."
    },
    "sources": [
      {
        "t": "Warta Bali – BWS Bali Penida Susun Masterplan Pengendali Banjir Tukad Mati (4 Des 2026)",
        "u": "https://wartabalionline.com/2026/12/04/bws-bali-penida-susun-masterplan-pengendali-banjir-tukad-mati/"
      },
      {
        "t": "Jarrak Pos Bali – Curah Hujan Ekstrem dan Sampah Jadi Pemicu Utama, BWS Bali Penida Paparkan Rencana Pengendalian Banjir (24 Des 2025)",
        "u": "https://jarrakposbali.com/curah-hujan-ekstrem-dan-sampah-jadi-pemicu-utama-bws-bali-penida-paparkan-rencana-pengendalian-banjir/"
      }
    ],
    "id": {
      "tag": "Infrastruktur",
      "title": "BWS Bali Penida susun masterplan banjir Tukad Mati, kolam retensi disiapkan untuk Seminyak–Legian",
      "summary": "Balai Wilayah Sungai Bali Penida menyusun masterplan pengendalian banjir DAS Tukad Mati yang melintasi Denpasar dan Badung. Rencananya mencakup kolam retensi, normalisasi sungai, waduk muara, dan sistem peringatan dini.",
      "body": [
        {
          "p": "Balai Wilayah Sungai (BWS) Bali Penida menyosialisasikan rencana masterplan pengendalian banjir daerah aliran sungai (DAS) Tukad Mati pada Selasa, 1 Desember 2026, di Kantor Camat Kuta. DAS ini melintasi Kota Denpasar dan Kabupaten Badung."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Banjir dan genangan sering terjadi di Kecamatan Kuta, terutama di kawasan Seminyak dan Legian.",
            "Langkah yang direncanakan: pembangunan parapet, normalisasi sungai, kolam retensi, penataan jaringan, waduk di muara Tukad Mati, dan sistem peringatan dini.",
            "Kolam retensi diusulkan di kawasan Gunung Soputan dan area Sentral Parkir untuk menampung air hujan sementara sebelum dialirkan ke Tukad Mati.",
            "Camat Kuta I Made Agus Suantara berharap rencana ini tidak berhenti di masterplan, tetapi benar-benar ditindaklanjuti. Pemberitaan belum menyebut anggaran maupun jadwal pembangunan.",
            "Sebelumnya, pada banjir 10 September 2025, Tukad Mati termasuk DAS yang paling terdampak bersama Tukad Badung dan Tukad Ayung; BWS saat itu menyebut masterplan dan desain teknis (DED) pengendalian banjir Denpasar–Badung mulai disusun pada tahun anggaran 2026."
          ]
        },
        {
          "h": "Artinya bagi buyer, investor, dan pemilik lahan"
        },
        {
          "p": "Kuta, Legian, dan Seminyak adalah kawasan sewa dan komersial yang mahal, tetapi sebagian titiknya rawan genangan saat hujan lebat. Masterplan ini langkah awal yang positif, namun manfaatnya baru terasa setelah proyek fisik dibangun. Bali Are Property (agen independen sejak 2009) menyarankan calon buyer di kawasan ini menanyakan riwayat banjir kepada penjual dan warga sekitar, memeriksa elevasi lahan dan drainase, serta bila memungkinkan melakukan survei saat musim hujan."
        }
      ]
    },
    "en": {
      "tag": "Infrastructure",
      "title": "River authority drafts Tukad Mati flood masterplan, with retention ponds planned for Seminyak–Legian",
      "summary": "The Bali Penida River Basin Authority is drafting a flood-control masterplan for the Tukad Mati watershed, which crosses Denpasar and Badung. The plan includes retention ponds, river normalisation, an estuary reservoir and an early warning system.",
      "body": [
        {
          "p": "The Bali Penida River Basin Authority (BWS) presented its planned flood-control masterplan for the Tukad Mati watershed on Tuesday, 1 December 2026, at the Kuta district office. The watershed crosses Denpasar City and Badung Regency."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "Flooding and standing water occur often in Kuta district, especially in Seminyak and Legian.",
            "Planned measures: parapet walls, river normalisation, retention ponds, network improvements, a reservoir at the Tukad Mati estuary and an early warning system.",
            "Retention ponds are proposed in the Gunung Soputan area and the Sentral Parkir area to hold rainwater temporarily before it flows into Tukad Mati.",
            "Kuta district head I Made Agus Suantara said he hopes the plan will not stop at the masterplan but will actually be carried out. The reports do not yet give a budget or construction timeline.",
            "Earlier, in the flood of 10 September 2025, Tukad Mati was among the worst-hit watersheds together with Tukad Badung and Tukad Ayung; BWS said at the time that a flood-control masterplan and detailed engineering design (DED) for Denpasar–Badung would start in the 2026 fiscal year."
          ]
        },
        {
          "h": "What it means for buyers, investors and landowners"
        },
        {
          "p": "Kuta, Legian and Seminyak are expensive rental and commercial areas, but some spots are prone to standing water in heavy rain. The masterplan is a positive first step, but its benefits will only be felt once physical works are built. Bali Are Property (an independent agency since 2009) advises buyers in these areas to ask the seller and neighbours about the flood history, check the land elevation and drainage, and if possible view the property during the rainy season."
        }
      ]
    },
    "ru": {
      "tag": "Инфраструктура",
      "title": "Речное управление готовит генплан защиты от наводнений Тукад Мати; для Семиньяка и Легиана планируют пруды-накопители",
      "summary": "Управление речного бассейна Бали-Пенида разрабатывает генеральный план защиты от наводнений для бассейна реки Тукад Мати, который проходит через Денпасар и Бадунг. План включает пруды-накопители, расчистку русла, водохранилище в устье и систему раннего оповещения.",
      "body": [
        {
          "p": "Управление речного бассейна (BWS) Бали-Пенида во вторник, 1 декабря 2026 года, представило в администрации района Кута планируемый генеральный план защиты от наводнений для бассейна реки Тукад Мати. Бассейн проходит через город Денпасар и округ Бадунг."
        },
        {
          "h": "Главные факты"
        },
        {
          "ul": [
            "Наводнения и подтопления часто случаются в районе Кута, особенно в Семиньяке и Легиане.",
            "Планируемые меры: парапеты, расчистка и выпрямление русла, пруды-накопители, обустройство сети каналов, водохранилище в устье Тукад Мати и система раннего оповещения.",
            "Пруды-накопители предлагают разместить в районе Гунунг Сопутан и на территории Сентрал Паркир, чтобы временно задерживать дождевую воду перед её сбросом в Тукад Мати.",
            "Глава района Кута И Маде Агус Суантара выразил надежду, что дело не ограничится генпланом и он будет реализован. Бюджет и сроки строительства в сообщениях пока не названы.",
            "Ранее, во время наводнения 10 сентября 2025 года, Тукад Мати вошла в число наиболее пострадавших бассейнов вместе с Тукад Бадунг и Тукад Аюнг; тогда BWS сообщило, что генплан и детальный инженерный проект (DED) защиты от наводнений для Денпасара и Бадунга начнут разрабатывать в 2026 бюджетном году."
          ]
        },
        {
          "h": "Что это значит для покупателей, инвесторов и владельцев земли"
        },
        {
          "p": "Кута, Легиан и Семиньяк — дорогие районы для аренды и коммерции, но отдельные участки там подтапливает в сильные дожди. Генплан — хороший первый шаг, однако эффект появится только после строительства самих объектов. Bali Are Property (независимое агентство с 2009 года) советует покупателям в этих районах расспросить продавца и соседей об истории подтоплений, проверить высоту участка и дренаж и по возможности осмотреть объект в сезон дождей."
        }
      ]
    }
  },
  {
    "slug": "badung-tinjau-proyek-pantai-bingin-parkir-uluwatu-air",
    "date": "2026-11-30",
    "ig": {
      "stat": "1.200 l/d",
      "statL": "pasokan air Badung Selatan, padahal kebutuhannya 2.000 liter/detik",
      "h": "Bupati Badung tinjau Bingin, parkir Uluwatu & air bersih",
      "pts": [
        "Pantai Bingin: fondasi & rencana pembebasan lahan untuk akses pantai",
        "Parkir luar Pura Uluwatu digarap bersama Desa Adat Pecatu",
        "Air Tukad Mati teknologi MBR 300 l/detik, target rampung ±2 minggu"
      ],
      "arti": "Akses pantai, parkir, dan air yang membaik menopang nilai properti di Bukit; tetap cek izin bangunan."
    },
    "sources": [
      {
        "t": "Bali Tribune – Pantau Proyek 2026, Bupati Badung Soroti Sodetan Kerobokan hingga Penataan Pantai Bingin (27 Nov 2026)",
        "u": "https://balitribune.co.id/content/pantau-proyek-2026-bupati-badung-soroti-sodetan-kerobokan-hingga-penataan-pantai-bingin"
      },
      {
        "t": "Bali Post – Monitoring Proyek Strategis Badung 2026, Bupati dan Wakil Bupati Soroti Sejumlah Proyek Infrastruktur dan Fasilitas Publik (26 Nov 2026)",
        "u": "https://www.balipost.com/news/2026/11/26/600150/Monitoring-Proyek-Strategis-Badung-2026,...html"
      },
      {
        "t": "Kilas Bali – Bupati-Wabup Badung Monitoring Sejumlah Proyek Strategis di 2026 (26 Nov 2026)",
        "u": "https://kilasbali.com/2026/11/26/bupati-wabup-badung-monitoring-sejumlah-proyek-strategis-di-2026/"
      }
    ],
    "id": {
      "tag": "Infrastruktur",
      "title": "Bupati Badung tinjau penataan Pantai Bingin, parkir Pura Uluwatu, dan pasokan air Badung Selatan",
      "summary": "Pada 26 November 2026 Bupati Badung Wayan Adi Arnawa dan Wabup Bagus Alit Sucipta memantau proyek strategis 2026, termasuk akses Pantai Bingin, parkir luar Pura Uluwatu, dan proyek air Tukad Mati untuk Badung Selatan.",
      "body": [
        {
          "p": "Bupati Badung I Wayan Adi Arnawa dan Wakil Bupati Bagus Alit Sucipta meninjau sejumlah proyek strategis Badung tahun 2026 pada Kamis, 26 November 2026. Beberapa di antaranya berada di Kuta Selatan dan menyangkut kawasan yang banyak diincar buyer villa."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Pantai Bingin: penataan dimulai dengan pekerjaan fondasi, disusul rencana pembebasan lahan untuk akses ke pantai, setelah penertiban bangunan tak berizin. Adi Arnawa menyebut ada bangunan tanpa izin, termasuk milik WNA, yang ditertibkan bersama Gubernur.",
            "Parkir luar Pura Uluwatu dikerjakan bersama Desa Adat Pecatu. Parkir dibangun lebih dulu, lalu warung di sepanjang kawasan Uluwatu ditata ke pinggir agar tercipta area hijau.",
            "Air bersih: kebutuhan Badung Selatan 2.000 liter per detik, sedangkan pasokan baru 1.200 liter per detik. Perumda Tirta Mangutama mengolah air Tukad Mati dengan teknologi membrane bioreactor (MBR) berkapasitas 300 liter per detik, ditargetkan rampung dua minggu lagi, ditambah potensi sumber baru 150 liter per detik.",
            "Proyek lain yang ditinjau: sodetan banjir Kerobokan, Puskesmas Kuta Utara II (progres 85 persen), Museum Taman Perdamaian di eks lokasi Bom Bali dengan parkir bawah tanah untuk 35 mobil dan 90 motor, serta jalan trace Pura Kulat–Labuan Sait."
          ]
        },
        {
          "h": "Artinya bagi buyer, investor, dan pemilik lahan"
        },
        {
          "p": "Bingin, Uluwatu, dan Pecatu adalah kawasan villa premium yang selama ini terkendala akses, parkir, dan air. Penataan akses pantai dan parkir membuat kawasan lebih tertata, sedangkan tambahan pasokan air menjawab masalah klasik Bukit. Namun penertiban di Bingin juga menjadi pengingat: bangunan tanpa izin bisa dibongkar. Bali Are Property (agen independen sejak 2009) menyarankan calon buyer memeriksa sertifikat, zona, PBG, dan jarak bangunan dari sempadan pantai, serta menanyakan sumber air (PDAM, sumur, atau tangki) sebelum membeli properti di Kuta Selatan."
        }
      ]
    },
    "en": {
      "tag": "Infrastructure",
      "title": "Badung regent inspects Bingin Beach upgrade, Uluwatu Temple parking and South Badung water supply",
      "summary": "On 26 November 2026 Badung Regent Wayan Adi Arnawa and Deputy Regent Bagus Alit Sucipta inspected the regency's 2026 strategic projects, including Bingin Beach access, parking outside Uluwatu Temple and the Tukad Mati water project for South Badung.",
      "body": [
        {
          "p": "Badung Regent I Wayan Adi Arnawa and Deputy Regent Bagus Alit Sucipta inspected several of Badung's 2026 strategic projects on Thursday, 26 November 2026. Some of them are in South Kuta and concern areas popular with villa buyers."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "Bingin Beach: the upgrade has started with foundation work, followed by planned land acquisition for beach access, after enforcement against unlicensed buildings. Adi Arnawa said there were buildings without permits, including ones owned by foreigners, which were dealt with together with the Governor.",
            "Parking outside Uluwatu Temple is being built together with the Pecatu customary village. The parking comes first; the stalls along the Uluwatu area will then be moved to the edge to create a green area.",
            "Clean water: South Badung needs 2,000 litres per second but supply is only 1,200 litres per second. The water utility Perumda Tirta Mangutama is treating Tukad Mati water with membrane bioreactor (MBR) technology with a capacity of 300 litres per second, due to finish in two weeks, plus a potential new source of 150 litres per second.",
            "Other projects inspected: the Kerobokan flood diversion, the Kuta Utara II community health centre (85 percent complete), the Peace Park Museum on the former Bali bombing site with underground parking for 35 cars and 90 motorbikes, and the Pura Kulat–Labuan Sait road."
          ]
        },
        {
          "h": "What it means for buyers, investors and landowners"
        },
        {
          "p": "Bingin, Uluwatu and Pecatu are premium villa areas long held back by access, parking and water. Better beach access and parking make the area more orderly, while extra water supply addresses a classic problem on the Bukit. But the Bingin enforcement is also a reminder that unlicensed buildings can be demolished. Bali Are Property (an independent agency since 2009) advises buyers to check the certificate, zoning, PBG building approval and the building's distance from the coastal setback, and to ask about the water source (mains, well or tanker) before buying property in South Kuta."
        }
      ]
    },
    "ru": {
      "tag": "Инфраструктура",
      "title": "Глава Бадунга проверил благоустройство пляжа Бингин, парковку у храма Улувату и водоснабжение юга Бадунга",
      "summary": "26 ноября 2026 года глава округа Бадунг Ваян Ади Арнава и его заместитель Багус Алит Сучипта проверили стратегические проекты 2026 года, включая доступ к пляжу Бингин, парковку у храма Улувату и водный проект Тукад Мати для юга Бадунга.",
      "body": [
        {
          "p": "Глава округа Бадунг И Ваян Ади Арнава и его заместитель Багус Алит Сучипта в четверг, 26 ноября 2026 года, проверили ряд стратегических проектов Бадунга 2026 года. Часть из них находится в Южной Куте и касается районов, популярных у покупателей вилл."
        },
        {
          "h": "Главные факты"
        },
        {
          "ul": [
            "Пляж Бингин: благоустройство началось с работ по фундаменту, затем планируется выкуп земли для доступа к пляжу — после сноса незаконных построек. Ади Арнава сообщил, что там были здания без разрешений, в том числе принадлежащие иностранцам, и меры были приняты вместе с губернатором.",
            "Парковка у храма Улувату строится совместно с традиционной деревней Пекату. Сначала парковка, затем лавки вдоль района Улувату перенесут к краю, чтобы освободить зелёную зону.",
            "Чистая вода: югу Бадунга нужно 2000 литров в секунду, а подаётся только 1200 литров в секунду. Водоканал Perumda Tirta Mangutama очищает воду Тукад Мати по технологии мембранного биореактора (MBR) мощностью 300 литров в секунду; завершение ожидается через две недели, плюс возможный новый источник на 150 литров в секунду.",
            "Другие проверенные проекты: отвод паводковых вод в Керобокане, медцентр Кута Утара II (готовность 85 процентов), Музей парка мира на месте теракта на Бали с подземной парковкой на 35 автомобилей и 90 мотоциклов и дорога Пура Кулат — Лабуан Саит."
          ]
        },
        {
          "h": "Что это значит для покупателей, инвесторов и владельцев земли"
        },
        {
          "p": "Бингин, Улувату и Пекату — премиальные районы вилл, развитие которых долго сдерживали доступ, парковка и вода. Благоустройство доступа к пляжу и парковки упорядочивает район, а дополнительная вода решает классическую проблему Букита. Но снос в Бингине напоминает: здания без разрешений могут снести. Bali Are Property (независимое агентство с 2009 года) советует до покупки недвижимости в Южной Куте проверить сертификат, зонирование, разрешение на строительство PBG и расстояние здания от прибрежной охранной зоны, а также уточнить источник воды (водопровод, скважина или цистерна)."
        }
      ]
    }
  },
  {
    "slug": "bvrma-37-ribu-vila-online-17-ribu-oss",
    "date": "2026-11-30",
    "ig": {
      "stat": "17 ribu",
      "statL": "dari ±37 ribu vila di platform digital yang tercatat di sistem OSS",
      "h": "Baru 17 ribu dari 37 ribu vila online terdaftar di OSS",
      "pts": [
        "Data BVRMA di rapat bulanan, Dinas Pariwisata Bali, 19 Nov 2026",
        "±40% properti terkait kepemilikan/investasi asing (pengamatan awal)",
        "1 Juni 2027: momentum penertiban izin oleh Kementerian Investasi"
      ],
      "arti": "Beli villa untuk disewakan? Pastikan izin usahanya (NIB/KBLI) sudah tercatat di OSS sebelum transaksi."
    },
    "sources": [
      {
        "t": "Warta Bali – Soroti 37 Ribu Villa di Platform Digital, Hanya 17 Ribu Terdaftar di OSS (19 Nov 2026)",
        "u": "https://wartabalionline.com/2026/11/19/soroti-37-ribu-villa-di-platform-digital-hanya-17-ribu-terdaftar-di-oss/"
      },
      {
        "t": "Asia Hotelier – Bali Illegal Villas: 37,000 Listed Online, Only 17,000 in the Licensing System, and a 1 June 2027 Date Owners Should Plan Around (23 Nov 2026)",
        "u": "https://asiahotelier.com/news/bali-illegal-villas-oss-licensing"
      }
    ],
    "id": {
      "tag": "Regulasi",
      "title": "BVRMA: sekitar 37 ribu vila tayang di platform digital, baru 17 ribu tercatat di OSS",
      "summary": "Ketua Bali Villa Rental and Management Association (BVRMA) Kadek Adnyana menyebut sekitar 37 ribu vila terlisting online, tetapi baru sekitar 17 ribu yang tercatat di OSS. Tanggal 1 Juni 2027 disebut momentum penertiban perizinan Kementerian Investasi.",
      "body": [
        {
          "p": "Dalam rapat bulanan BVRMA di Kantor Dinas Pariwisata Provinsi Bali pada Kamis, 19 November 2026, Ketua Bali Villa Rental and Management Association (BVRMA) I Kadek Adnyana memaparkan kesenjangan antara jumlah vila yang dipasarkan secara online dan yang memiliki izin."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Sekitar 37 ribu vila terlisting di berbagai platform digital, sedangkan baru sekitar 17 ribu properti yang tercatat dalam sistem Online Single Submission (OSS).",
            "Menurut pengamatan sementara asosiasi (bukan hasil kajian khusus), sekitar 40 persen properti yang diamati terkait kepemilikan atau investasi asing.",
            "Tanggal 1 Juni 2027 disebut sebagai salah satu momentum penting dalam agenda penertiban perizinan oleh Kementerian Investasi. Rincian aturannya belum dijelaskan dalam laporan.",
            "Delisting (penghapusan sementara dari platform) sudah beberapa kali dilakukan lewat koordinasi pemerintah dan asosiasi, dan permohonan izin meningkat setelah penertiban. BVRMA mendorong platform mensyaratkan izin sebelum vila bisa tayang.",
            "BVRMA juga sedang menyusun standar bisnis industri vila bersama Kementerian Pariwisata RI."
          ]
        },
        {
          "h": "Artinya bagi buyer, investor, dan pemilik villa"
        },
        {
          "p": "Jika lebih dari separuh vila yang tayang online belum tercatat di OSS, risiko delisting dan penertiban nyata, terutama menjelang 2027. Villa tanpa izin usaha yang sesuai bisa kehilangan pendapatan sewa dan sulit dijual kembali. Bali Are Property (agen independen sejak 2009) menyarankan calon buyer villa sewaan meminta NIB, KBLI yang sesuai, PBG, dan SLF, lalu mencocokkannya di OSS sebelum transaksi. Pemilik villa yang belum berizin sebaiknya mulai mengurusnya sekarang."
        },
        {
          "note": "Catatan: ringkasan ini bukan nasihat hukum. Angka berasal dari pengamatan asosiasi; aturan terkait 1 Juni 2027 masih perlu menunggu penjelasan resmi pemerintah."
        }
      ]
    },
    "en": {
      "tag": "Regulation",
      "title": "BVRMA: about 37,000 villas listed on digital platforms, only 17,000 recorded in OSS",
      "summary": "Bali Villa Rental and Management Association (BVRMA) chair Kadek Adnyana said about 37,000 villas are listed online but only about 17,000 are recorded in the OSS licensing system. 1 June 2027 was named as a key date in the Investment Ministry's licensing enforcement.",
      "body": [
        {
          "p": "At BVRMA's monthly meeting at the Bali Provincial Tourism Office on Thursday, 19 November 2026, Bali Villa Rental and Management Association (BVRMA) chair I Kadek Adnyana described the gap between the number of villas marketed online and those holding permits."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "About 37,000 villas are listed on various digital platforms, while only about 17,000 properties are recorded in the Online Single Submission (OSS) system.",
            "According to the association's provisional observation (not a dedicated study), about 40 percent of the properties observed have links to foreign ownership or investment.",
            "1 June 2027 was named as one of the key dates in the Investment Ministry's licensing enforcement agenda. The detailed rules were not explained in the reports.",
            "Delisting (temporary removal from platforms) has been carried out several times through coordination between the government and the association, and permit applications have risen since enforcement. BVRMA is urging platforms to require permits before a villa can be listed.",
            "BVRMA is also drafting business standards for the villa industry with the Ministry of Tourism."
          ]
        },
        {
          "h": "What it means for buyers, investors and villa owners"
        },
        {
          "p": "If more than half of the villas listed online are not recorded in OSS, the risk of delisting and enforcement is real, especially heading into 2027. A villa without the right business permit can lose rental income and be hard to resell. Bali Are Property (an independent agency since 2009) advises buyers of rental villas to ask for the NIB business ID, the correct KBLI code, the PBG and the SLF, and to check them in OSS before the transaction. Owners of unlicensed villas should start the process now."
        },
        {
          "note": "Note: this summary is not legal advice. The figures come from the association's observations; the rules linked to 1 June 2027 still await official government clarification."
        }
      ]
    },
    "ru": {
      "tag": "Регулирование",
      "title": "BVRMA: около 37 тысяч вилл размещены на онлайн-платформах, в OSS зарегистрированы лишь 17 тысяч",
      "summary": "Председатель Ассоциации аренды и управления виллами Бали (BVRMA) Кадек Аднъяна сообщил, что онлайн размещено около 37 тысяч вилл, но в системе лицензирования OSS зарегистрировано лишь около 17 тысяч. 1 июня 2027 года названо ключевой датой в наведении порядка с лицензиями Министерством инвестиций.",
      "body": [
        {
          "p": "На ежемесячном собрании BVRMA в здании Департамента туризма провинции Бали в четверг, 19 ноября 2026 года, председатель Ассоциации аренды и управления виллами Бали (BVRMA) И Кадек Аднъяна рассказал о разрыве между числом вилл, продвигаемых онлайн, и числом вилл с разрешениями."
        },
        {
          "h": "Главные факты"
        },
        {
          "ul": [
            "Около 37 тысяч вилл размещены на различных цифровых платформах, тогда как в системе Online Single Submission (OSS) зарегистрировано лишь около 17 тысяч объектов.",
            "По предварительным наблюдениям ассоциации (не специальное исследование), около 40 процентов рассмотренных объектов связаны с иностранным владением или инвестициями.",
            "1 июня 2027 года названо одной из ключевых дат в программе Министерства инвестиций по наведению порядка с лицензиями. Подробные правила в публикациях не раскрыты.",
            "Делистинг (временное удаление с платформ) уже проводился несколько раз при координации правительства и ассоциации, а число заявок на разрешения выросло после проверок. BVRMA призывает платформы требовать разрешение до размещения виллы.",
            "BVRMA также разрабатывает бизнес-стандарты для отрасли вилл вместе с Министерством туризма."
          ]
        },
        {
          "h": "Что это значит для покупателей, инвесторов и владельцев вилл"
        },
        {
          "p": "Если более половины вилл, размещённых онлайн, не зарегистрированы в OSS, риск делистинга и проверок реален, особенно в преддверии 2027 года. Вилла без нужного разрешения на бизнес может потерять арендный доход и с трудом перепродаваться. Bali Are Property (независимое агентство с 2009 года) советует покупателям арендных вилл запросить NIB, правильный код KBLI, PBG и SLF и сверить их в OSS до сделки. Владельцам вилл без разрешений стоит начать оформление уже сейчас."
        },
        {
          "note": "Примечание: этот обзор не является юридической консультацией. Цифры основаны на наблюдениях ассоциации; правила, связанные с 1 июня 2027 года, ещё ждут официальных разъяснений правительства."
        }
      ]
    }
  },
  {
    "slug": "first-guardian-dana-australia-vila-briix-mangkrak-bali",
    "date": "2026-11-30",
    "ig": {
      "stat": "A$40 jt",
      "statL": "dana First Guardian yang menurut Conrad Warren dipakai untuk proyek Briix",
      "h": "Dana Australia mengalir ke villa Briix yang mangkrak di Bali",
      "pts": [
        "Likuidator First Guardian menelusuri dana hampir A$178 juta",
        "±A$90 juta ke proyek Bali & Lombok yang tak dibangun/setengah jadi",
        "Proyek Briix di Umalas, Uluwatu, Jimbaran: belum ada yang selesai"
      ],
      "arti": "Beli off-plan? Cek rekam jejak developer, status lahan, PBG, dan progres fisik sebelum membayar."
    },
    "sources": [
      {
        "t": "Asia Hotelier – First Guardian's Bali Villas: Liquidators Trace Australian Fund Money to Unfinished Briix Sites in Umalas, Uluwatu and Jimbaran (26 Nov 2026)",
        "u": "https://asiahotelier.com/news/first-guardian-bali-villas-briix-liquidators"
      },
      {
        "t": "Lawyerly – First Guardian sank $83M into unfinished Bali developments, court told (17 Nov 2026)",
        "u": "https://www.lawyerly.com.au/first-guardian-sunk-83m-into-unfinished-bali-develoments-court-told/"
      }
    ],
    "id": {
      "tag": "Investasi",
      "title": "Dana investor Australia First Guardian ditelusuri ke proyek villa Briix yang mangkrak di Umalas, Uluwatu, dan Jimbaran",
      "summary": "Likuidator dana investasi Australia First Guardian, yang merugikan sekitar 6.000 investor A$512 juta, menelusuri aliran dana ke proyek Bali dan Lombok. Menurut pemeriksaan di pengadilan, A$40 juta dipakai untuk proyek villa Briix yang tidak pernah selesai.",
      "body": [
        {
          "p": "Kasus runtuhnya First Guardian, skema investasi Australia yang menurut Asia Hotelier merugikan sekitar 6.000 investor sebesar A$512 juta, kini menyentuh properti Bali. Likuidator menelusuri dana hampir A$178 juta (mengutip The Age, 20 November) dan memeriksa mantan rekanan Conrad Warren di Federal Court Australia bulan ini."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Sekitar A$90 juta disebut mengalir ke proyek pembangunan di Bali dan Lombok yang tidak pernah dimulai atau hanya setengah jadi. Lawyerly melaporkan pemeriksaan soal dana $83 juta yang ditanam di tiga proyek hotel Bali yang belum selesai.",
            "A$40 juta mengalir ke satu perusahaan Maleo; Warren mengonfirmasi dan menyatakan dana itu dipakai untuk proyek Briix, bukan untuk melunasi utang sebagaimana tujuan awalnya.",
            "Proyek Briix yang disebut: villa di Umalas, proyek di Uluwatu (Bukit), proyek di Jimbaran, dan resort Siwa di Lombok. Belum ada yang selesai; lokasi Umalas masih tertutup pagar seng. Briix tutup pada 2024.",
            "Warren membantah sebagai eksekutif senior First Guardian. Tuduhan dalam kasus ini belum diuji di persidangan."
          ]
        },
        {
          "h": "Artinya bagi buyer dan investor"
        },
        {
          "p": "Kasus ini menunjukkan risiko proyek off-plan dan skema investasi properti yang dipasarkan ke investor luar negeri tanpa kepastian pembangunan. Bali Are Property (agen independen sejak 2009) menyarankan calon buyer memeriksa rekam jejak developer, sertifikat dan status lahan atas nama siapa, PBG, progres fisik di lapangan, serta skema pembayaran bertahap sesuai progres, dan menghindari pembayaran besar di muka sebelum dokumen jelas."
        },
        {
          "note": "Catatan: ringkasan ini bukan nasihat hukum maupun nasihat investasi. Tuduhan dalam kasus ini belum diputus pengadilan."
        }
      ]
    },
    "en": {
      "tag": "Investment",
      "title": "Australian First Guardian fund money traced to unfinished Briix villa projects in Umalas, Uluwatu and Jimbaran",
      "summary": "Liquidators of the Australian investment fund First Guardian, which cost about 6,000 investors A$512 million, are tracing money to Bali and Lombok projects. According to court examinations, A$40 million went into Briix villa projects that were never finished.",
      "body": [
        {
          "p": "The collapse of First Guardian, an Australian investment scheme that according to Asia Hotelier cost about 6,000 investors A$512 million, now reaches Bali property. Liquidators are tracing nearly A$178 million (citing The Age, 20 November) and examined former associate Conrad Warren in Australia's Federal Court this month."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "About A$90 million is said to have gone into developments in Bali and Lombok that were never started or only partly built. Lawyerly reported questioning about $83 million sunk into three unfinished Bali hotel projects.",
            "A$40 million went to one Maleo company; Warren confirmed this and said the money was used for the Briix developments, not to clear the debt it was originally meant for.",
            "Briix projects named: villas in Umalas, a project in Uluwatu (Bukit), a project in Jimbaran and the Siwa resort in Lombok. None has been completed; the Umalas site is still behind hoardings. Briix closed in 2024.",
            "Warren denies being a senior First Guardian executive. The allegations in the case have not been tested at trial."
          ]
        },
        {
          "h": "What it means for buyers and investors"
        },
        {
          "p": "The case shows the risk of off-plan projects and property investment schemes marketed to overseas investors without certainty of construction. Bali Are Property (an independent agency since 2009) advises buyers to check the developer's track record, the land certificate and whose name it is in, the PBG building approval, physical progress on site and a payment schedule tied to construction progress, and to avoid large upfront payments before the documents are clear."
        },
        {
          "note": "Note: this summary is not legal or investment advice. The allegations in this case have not been decided by a court."
        }
      ]
    },
    "ru": {
      "tag": "Инвестиции",
      "title": "Деньги австралийского фонда First Guardian отслежены до недостроенных вилл Briix в Умаласе, Улувату и Джимбаране",
      "summary": "Ликвидаторы австралийского инвестфонда First Guardian, из-за краха которого около 6000 инвесторов потеряли 512 млн австралийских долларов, отслеживают деньги, ушедшие в проекты на Бали и Ломбоке. По данным судебных допросов, 40 млн австралийских долларов ушли в так и не достроенные виллы Briix.",
      "body": [
        {
          "p": "Крах First Guardian — австралийской инвестиционной схемы, из-за которой, по данным Asia Hotelier, около 6000 инвесторов потеряли 512 млн австралийских долларов, — затронул недвижимость Бали. Ликвидаторы отслеживают почти 178 млн австралийских долларов (со ссылкой на The Age, 20 ноября) и в этом месяце допросили бывшего партнёра Конрада Уоррена в Федеральном суде Австралии."
        },
        {
          "h": "Главные факты"
        },
        {
          "ul": [
            "Около 90 млн австралийских долларов, по данным издания, ушли в проекты на Бали и Ломбоке, которые так и не начали или построили лишь частично. Lawyerly сообщил о допросе по поводу 83 млн долларов, вложенных в три недостроенных гостиничных проекта на Бали.",
            "40 млн австралийских долларов получила одна из компаний Maleo; Уоррен подтвердил это и заявил, что деньги пошли на проекты Briix, а не на погашение долга, как планировалось.",
            "Названные проекты Briix: виллы в Умаласе, проект в Улувату (Букит), проект в Джимбаране и курорт Siwa на Ломбоке. Ни один не завершён; участок в Умаласе до сих пор за строительным ограждением. Briix закрылась в 2024 году.",
            "Уоррен отрицает, что был топ-менеджером First Guardian. Обвинения по делу не проверены в суде."
          ]
        },
        {
          "h": "Что это значит для покупателей и инвесторов"
        },
        {
          "p": "Дело показывает риски проектов на стадии котлована и схем инвестиций в недвижимость, которые продают иностранным инвесторам без гарантий строительства. Bali Are Property (независимое агентство с 2009 года) советует проверять репутацию застройщика, сертификат на землю и на чьё имя он оформлен, разрешение PBG, фактический ход работ на участке и график платежей, привязанный к этапам строительства, а также избегать крупных предоплат до прояснения документов."
        },
        {
          "note": "Примечание: этот обзор не является юридической или инвестиционной консультацией. Обвинения по делу не рассмотрены судом."
        }
      ]
    }
  },
  {
    "slug": "kek-sanur-investasi-rp5-76-triliun-wisata-medis",
    "date": "2026-11-30",
    "ig": {
      "stat": "Rp5,76 T",
      "statL": "realisasi investasi kumulatif KEK Sanur sejak 2023 s.d. triwulan III 2026",
      "h": "Investasi KEK Sanur tembus Rp5,76 triliun",
      "pts": [
        "36.798 kunjungan pasien, 22.046 di antaranya pasien WNA",
        "5.911 tenaga kerja terserap dari 15 pelaku usaha",
        "Target 2030: investasi Rp10,2 triliun dan ±43 ribu tenaga kerja"
      ],
      "arti": "Wisata medis berpotensi menambah permintaan hunian sewa di sekitar Sanur dan Denpasar Selatan."
    },
    "sources": [
      {
        "t": "ANTARA News Bali – Realisasi investasi di KEK Sanur tembus Rp5,76 triliun (16 Nov 2026)",
        "u": "https://bali.antaranews.com/berita/419071/realisasi-investasi-di-kek-sanur-tembus-rp576-triliun"
      }
    ],
    "id": {
      "tag": "Investasi",
      "title": "Investasi KEK Sanur tembus Rp5,76 triliun, kunjungan pasien capai 36.798",
      "summary": "Realisasi investasi Kawasan Ekonomi Khusus (KEK) Sanur sejak 2023 hingga triwulan III 2026 mencapai Rp5,76 triliun dengan 5.911 tenaga kerja dan 15 pelaku usaha. Kunjungan pasien tercatat 36.798, mayoritas WNA.",
      "body": [
        {
          "p": "ANTARA melaporkan pada 16 November 2026 bahwa realisasi investasi kumulatif di KEK Sanur, kawasan ekonomi khusus kesehatan dan pariwisata, mencapai Rp5,76 triliun sejak 2023 hingga triwulan III 2026, dengan penyerapan 5.911 tenaga kerja dari 15 pelaku usaha."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Investasi 2026 hingga triwulan III sebesar Rp515,87 miliar atau 41,07 persen dari target 2026 Rp1,25 triliun, dengan 636 tenaga kerja baru.",
            "Kunjungan pasien hingga triwulan III 2026: 36.798, terdiri dari 14.752 pasien WNI dan 22.046 pasien WNA.",
            "Dampak ekonomi semester I 2026 mencapai Rp1,13 triliun.",
            "Fasilitas yang beroperasi antara lain Bali International Hospital (sejak 14 April 2025), Alster Lake Clinic, dan The Solitaire Clinic; Alpha IVF, JEC Eye Hospitals and Clinics, dan Fontaine Vitale sedang dikembangkan.",
            "Menurut Dewan Nasional KEK, target hingga 2030 adalah investasi Rp10,2 triliun dan sekitar 43 ribu tenaga kerja. Menko Perekonomian Airlangga Hartarto menyebut hampir 2 juta WNI berobat ke luar negeri tiap tahun."
          ]
        },
        {
          "h": "Artinya bagi buyer, investor, dan pemilik properti"
        },
        {
          "p": "KEK Sanur membawa pasien asing, keluarga pendamping, dan tenaga medis ke Sanur. Bali Are Property (agen independen sejak 2009) melihat ini berpotensi menambah permintaan sewa bulanan dan jangka menengah untuk rumah, villa, dan apartemen di Sanur dan Denpasar Selatan. Calon investor sebaiknya menghitung imbal hasil dengan data sewa nyata di sekitar kawasan, bukan hanya proyeksi, dan memastikan izin usaha bila properti akan disewakan."
        },
        {
          "note": "Catatan: ringkasan ini bukan nasihat investasi."
        }
      ]
    },
    "en": {
      "tag": "Investment",
      "title": "Sanur Special Economic Zone investment passes IDR 5.76 trillion, patient visits reach 36,798",
      "summary": "Investment in the Sanur Special Economic Zone (KEK Sanur) from 2023 to Q3 2026 reached IDR 5.76 trillion, with 5,911 jobs and 15 businesses. Patient visits totalled 36,798, most of them foreigners.",
      "body": [
        {
          "p": "ANTARA reported on 16 November 2026 that cumulative investment in KEK Sanur, a special economic zone for health and tourism, reached IDR 5.76 trillion from 2023 to Q3 2026, with 5,911 jobs from 15 businesses."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "Investment in 2026 up to Q3 was IDR 515.87 billion, or 41.07 percent of the 2026 target of IDR 1.25 trillion, with 636 new jobs.",
            "Patient visits up to Q3 2026: 36,798, made up of 14,752 Indonesian and 22,046 foreign patients.",
            "Economic impact in the first half of 2026 reached IDR 1.13 trillion.",
            "Operating facilities include Bali International Hospital (since 14 April 2025), Alster Lake Clinic and The Solitaire Clinic; Alpha IVF, JEC Eye Hospitals and Clinics and Fontaine Vitale are under development.",
            "According to the National SEZ Council, the target to 2030 is IDR 10.2 trillion of investment and about 43,000 jobs. Coordinating Economic Minister Airlangga Hartarto said almost 2 million Indonesians seek treatment abroad every year."
          ]
        },
        {
          "h": "What it means for buyers, investors and property owners"
        },
        {
          "p": "KEK Sanur brings foreign patients, accompanying family and medical staff to Sanur. Bali Are Property (an independent agency since 2009) sees potential for more monthly and medium-term rental demand for houses, villas and apartments in Sanur and South Denpasar. Investors should calculate yields from real rental data around the zone, not just projections, and make sure business permits are in place if the property will be rented out."
        },
        {
          "note": "Note: this summary is not investment advice."
        }
      ]
    },
    "ru": {
      "tag": "Инвестиции",
      "title": "Инвестиции в ОЭЗ Санур превысили 5,76 трлн рупий, визиты пациентов достигли 36 798",
      "summary": "Инвестиции в особую экономическую зону Санур (KEK Sanur) с 2023 года по III квартал 2026 года составили 5,76 трлн рупий, 5911 рабочих мест и 15 компаний. Зафиксировано 36 798 визитов пациентов, большинство — иностранцы.",
      "body": [
        {
          "p": "ANTARA сообщило 16 ноября 2026 года, что накопленные инвестиции в KEK Sanur — особую экономическую зону здравоохранения и туризма — с 2023 года по III квартал 2026 года достигли 5,76 трлн рупий; 15 компаний создали 5911 рабочих мест."
        },
        {
          "h": "Главные факты"
        },
        {
          "ul": [
            "Инвестиции за 2026 год по III квартал составили 515,87 млрд рупий, или 41,07 процента от плана на 2026 год в 1,25 трлн рупий; создано 636 новых рабочих мест.",
            "Визиты пациентов по III квартал 2026 года: 36 798, из них 14 752 индонезийца и 22 046 иностранцев.",
            "Экономический эффект за первое полугодие 2026 года — 1,13 трлн рупий.",
            "Работают, в частности, Bali International Hospital (с 14 апреля 2025 года), Alster Lake Clinic и The Solitaire Clinic; в разработке Alpha IVF, JEC Eye Hospitals and Clinics и Fontaine Vitale.",
            "По данным Национального совета ОЭЗ, цель до 2030 года — 10,2 трлн рупий инвестиций и около 43 тысяч рабочих мест. Координирующий министр экономики Эрланга Хартарто отметил, что почти 2 млн индонезийцев ежегодно лечатся за рубежом."
          ]
        },
        {
          "h": "Что это значит для покупателей, инвесторов и владельцев недвижимости"
        },
        {
          "p": "KEK Sanur привлекает в Санур иностранных пациентов, сопровождающих их родственников и медперсонал. Bali Are Property (независимое агентство с 2009 года) видит здесь потенциал роста спроса на помесячную и среднесрочную аренду домов, вилл и апартаментов в Сануре и Южном Денпасаре. Инвесторам стоит считать доходность по реальным данным аренды вокруг зоны, а не только по прогнозам, и оформить разрешения на бизнес, если объект будет сдаваться."
        },
        {
          "note": "Примечание: этот обзор не является инвестиционной консультацией."
        }
      ]
    }
  },
  {
    "slug": "tunggakan-phr-badung-rp800-miliar",
    "date": "2026-11-30",
    "ig": {
      "stat": "Rp800 M+",
      "statL": "tunggakan pajak hotel dan restoran (PHR) di Kabupaten Badung",
      "h": "Tunggakan pajak hotel & restoran Badung lebih dari Rp800 M",
      "pts": [
        "Disorot Komisi I DPRD Badung dalam raker 11 November 2026",
        "Pajak itu titipan wisatawan, hak pemda & masyarakat Badung",
        "Badung juga kekurangan sekitar 6.000 tenaga pelayanan publik"
      ],
      "arti": "Beli hotel atau villa usaha? Minta bukti setor PHR dan cek tunggakan pajak daerah sebelum transaksi."
    },
    "sources": [
      {
        "t": "Bali Tribune – Komisi I DPRD Badung Soroti Kekurangan 6.000 Tenaga Kerja dan Tunggakan Pajak Rp800 Miliar (11 Nov 2026)",
        "u": "https://balitribune.co.id/content/komisi-i-dprd-badung-soroti-kekurangan-6000-tenaga-kerja-dan-tunggakan-pajak-rp800-miliar"
      }
    ],
    "id": {
      "tag": "Pajak",
      "title": "DPRD Badung soroti tunggakan pajak hotel dan restoran lebih dari Rp800 miliar",
      "summary": "Komisi I DPRD Badung menyoroti tunggakan pajak hotel dan restoran (PHR) di Badung yang mencapai lebih dari Rp800 miliar, serta kekurangan sekitar 6.000 tenaga pelayanan publik, dalam rapat kerja 11 November 2026.",
      "body": [
        {
          "p": "Dalam rapat kerja dengan perangkat daerah di Gedung DPRD Badung pada Rabu, 11 November 2026, Komisi I DPRD Badung yang dipimpin Wakil Ketua I Gusti Lanang Umbara menyoroti tunggakan pajak hotel dan restoran (PHR) di Kabupaten Badung yang disebut lebih dari Rp800 miliar."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Tunggakan PHR di Badung lebih dari Rp800 miliar. Lanang Umbara menegaskan pajak itu hak pemerintah daerah dan masyarakat Badung, yaitu uang yang dititipkan wisatawan lewat transaksi hotel dan restoran dan tidak semestinya ditahan pengusaha.",
            "Rapat juga mencatat kekurangan sekitar 6.000 tenaga kerja di layanan publik, mulai dari guru, tenaga administrasi sekolah, tenaga kesehatan, hingga personel Satpol PP dan pemadam kebakaran.",
            "Rapat dihadiri antara lain Kepala Satpol PP Badung I Gusti Agung Ketut Suryanegara dan Kepala Dinas PMPTSP Made Surya Darma. Hasil evaluasi akan menjadi bahan penyusunan program kerja Pemkab Badung tahun anggaran 2027.",
            "Laporan tidak merinci jumlah wajib pajak yang menunggak maupun jadwal penagihan."
          ]
        },
        {
          "h": "Artinya bagi buyer, investor, dan pemilik usaha akomodasi"
        },
        {
          "p": "PHR adalah kewajiban pengelola hotel, villa, dan restoran. Tunggakan sebesar ini membuat penagihan dan pemeriksaan pajak daerah di Badung kemungkinan makin ketat. Bali Are Property (agen independen sejak 2009) menyarankan calon buyer hotel atau villa yang sudah beroperasi meminta bukti setor pajak daerah beberapa tahun terakhir dan memastikan tidak ada tunggakan atas nama usaha, karena kewajiban yang belum beres dapat menjadi beban setelah serah terima."
        },
        {
          "note": "Catatan: ringkasan ini bukan nasihat hukum maupun nasihat pajak."
        }
      ]
    },
    "en": {
      "tag": "Tax",
      "title": "Badung council highlights hotel and restaurant tax arrears of more than IDR 800 billion",
      "summary": "Commission I of the Badung Regional Council highlighted hotel and restaurant tax (PHR) arrears in Badung of more than IDR 800 billion, as well as a shortage of about 6,000 public-service workers, at a working meeting on 11 November 2026.",
      "body": [
        {
          "p": "At a working meeting with regency agencies at the Badung Regional Council building on Wednesday, 11 November 2026, Commission I, chaired by Deputy Chair I Gusti Lanang Umbara, highlighted hotel and restaurant tax (PHR) arrears in Badung Regency said to exceed IDR 800 billion."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "PHR arrears in Badung exceed IDR 800 billion. Lanang Umbara stressed that the tax belongs to the regional government and the people of Badung: it is money entrusted by tourists through hotel and restaurant transactions and should not be held back by business owners.",
            "The meeting also noted a shortage of about 6,000 public-service workers, from teachers and school administrative staff to health workers, Satpol PP officers and firefighters.",
            "Attendees included Badung Satpol PP head I Gusti Agung Ketut Suryanegara and investment and licensing office head Made Surya Darma. The findings will feed into the Badung government's work programme for the 2027 budget year.",
            "The report did not specify how many taxpayers are in arrears or a collection schedule."
          ]
        },
        {
          "h": "What it means for buyers, investors and accommodation owners"
        },
        {
          "p": "PHR is an obligation of hotel, villa and restaurant operators. Arrears of this size make stricter regional tax collection and audits in Badung likely. Bali Are Property (an independent agency since 2009) advises buyers of operating hotels or villas to ask for proof of regional tax payments for recent years and to make sure there are no arrears in the business's name, because unresolved obligations can become a burden after handover."
        },
        {
          "note": "Note: this summary is not legal or tax advice."
        }
      ]
    },
    "ru": {
      "tag": "Налоги",
      "title": "Совет Бадунга указал на недоимку по налогу с отелей и ресторанов более 800 млрд рупий",
      "summary": "Комиссия I регионального совета Бадунга на рабочем совещании 11 ноября 2026 года указала на недоимку по налогу с отелей и ресторанов (PHR) в Бадунге более 800 млрд рупий, а также на нехватку около 6000 работников госуслуг.",
      "body": [
        {
          "p": "На рабочем совещании с ведомствами округа в здании регионального совета Бадунга в среду, 11 ноября 2026 года, Комиссия I под председательством заместителя председателя И Густи Лананга Умбары указала на недоимку по налогу с отелей и ресторанов (PHR) в округе Бадунг, которая, по его словам, превышает 800 млрд рупий."
        },
        {
          "h": "Главные факты"
        },
        {
          "ul": [
            "Недоимка по PHR в Бадунге превышает 800 млрд рупий. Лананг Умбара подчеркнул, что этот налог принадлежит местным властям и жителям Бадунга: это деньги, доверенные туристами через оплату отелей и ресторанов, и предприниматели не должны их удерживать.",
            "На совещании также отметили нехватку около 6000 работников госуслуг — от учителей и школьных администраторов до медиков, сотрудников Satpol PP и пожарных.",
            "В совещании участвовали, в частности, глава Satpol PP Бадунга И Густи Агунг Кетут Сурьянегара и глава департамента инвестиций и лицензирования Маде Сурья Дарма. Итоги лягут в основу рабочей программы администрации Бадунга на 2027 бюджетный год.",
            "Число должников и график взыскания в публикации не указаны."
          ]
        },
        {
          "h": "Что это значит для покупателей, инвесторов и владельцев объектов размещения"
        },
        {
          "p": "PHR — обязанность операторов отелей, вилл и ресторанов. Недоимка такого размера делает вероятным ужесточение взыскания и проверок местных налогов в Бадунге. Bali Are Property (независимое агентство с 2009 года) советует покупателям действующих отелей или вилл запросить подтверждения уплаты местных налогов за последние годы и убедиться, что за бизнесом нет долгов, поскольку неурегулированные обязательства могут лечь на нового владельца после передачи."
        },
        {
          "note": "Примечание: этот обзор не является юридической или налоговой консультацией."
        }
      ]
    }
  },
  {
    "slug": "ump-bali-2027-naik-42-persen-hotel-villa",
    "date": "2026-11-23",
    "ig": {
      "stat": "+42,15%",
      "statL": "UMP Bali 2027: Rp4.559.287 per bulan, berlaku 1 Januari 2027",
      "h": "UMP Bali 2027 naik 42,15%, hotel berbintang Rp4,64 juta",
      "pts": [
        "Naik Rp1.351.828 dari UMP 2026 sebesar Rp3.207.459",
        "Upah minimum sektor hotel berbintang: Rp4.644.907 per bulan",
        "Badung bahas UMK 2027 mulai 23 Nov; UMK Badung 2026 Rp3,79 juta"
      ],
      "arti": "Biaya staf villa dan hotel naik mulai 2027: hitung ulang proyeksi imbal hasil sewa sebelum membeli."
    },
    "sources": [
      {
        "t": "ANTARA News Bali – UMP Bali 2027 naik drastis jadi Rp4,55 juta, ini pertimbangan yang dilakukan Gubernur Koster (20 Nov 2026)",
        "u": "https://bali.antaranews.com/berita/419511/ump-bali-2027-naik-drastis-jadi-rp455-juta-ini-pertimbangan-yang-dilakukan-gubernur-koster"
      },
      {
        "t": "Bali Post – UMP Bali 2027 tembus Rp4,55 juta, Disperinaker Badung segera bahas UMK dan UMSK (22 Nov 2026)",
        "u": "https://www.balipost.com/news/2026/11/22/598725/UMP-Bali-2027-Tembus-Rp4,55...html"
      }
    ],
    "id": {
      "tag": "Regulasi",
      "title": "UMP Bali 2027 naik 42,15% jadi Rp4.559.287, upah minimum hotel berbintang Rp4.644.907",
      "summary": "Gubernur Bali Wayan Koster menetapkan UMP 2027 sebesar Rp4.559.287 per bulan, naik 42,15% dari 2026, serta upah minimum sektor hotel berbintang Rp4.644.907. Keduanya berlaku 1 Januari 2027; Badung mulai membahas UMK 2027.",
      "body": [
        {
          "p": "Pemprov Bali menetapkan Upah Minimum Provinsi (UMP) 2027 sebesar Rp4.559.287 per bulan lewat Keputusan Gubernur Bali Nomor 995/03-M/HK/2026 yang ditandatangani Jumat, 20 November 2026. Angka ini naik Rp1.351.828 atau 42,15% dari UMP 2026 sebesar Rp3.207.459, dan berlaku mulai 1 Januari 2027."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Gubernur juga menetapkan Upah Minimum Sektoral Provinsi (UMSP) 2027 untuk hotel berbintang sebesar Rp4.644.907 per bulan.",
            "Menurut ANTARA, penetapan merujuk pada berita acara Dewan Pengupahan Provinsi tertanggal 18 November 2026. Kebutuhan hidup layak (KHL) 2027 ditetapkan Rp5.604.481, sehingga UMP setara 81,35% KHL.",
            "Disperinaker Badung menjadwalkan sidang Dewan Pengupahan pada Senin, 23 November 2026, untuk rekomendasi UMK dan UMSK Badung 2027; angkanya belum diketahui.",
            "Sebagai pembanding, Bali Post mencatat UMK Badung 2026 sebesar Rp3.791.002,57 dan UMSK hotel bintang 4 dan 5 di Badung Rp3.828.912,60, tertinggi di Bali."
          ]
        },
        {
          "h": "Artinya bagi buyer, investor, dan pemilik villa"
        },
        {
          "p": "Gaji staf adalah salah satu biaya terbesar villa sewaan dan hotel. Dengan kenaikan upah minimum sebesar ini, biaya operasional properti sewaan di Bali, termasuk Kuta Selatan, akan naik mulai 2027, sementara UMK Badung yang biasanya lebih tinggi dari UMP masih akan ditetapkan. Bagi calon buyer villa investasi, Bali Are Property (agen independen sejak 2009) menyarankan meminta rincian biaya staf dalam proyeksi imbal hasil dari developer atau pengelola, dan memastikan angkanya sudah memakai upah 2027. Pemilik villa sebaiknya meninjau tarif sewa dan struktur staf sebelum tahun depan."
        },
        {
          "note": "Catatan: ringkasan ini bukan nasihat hukum maupun nasihat investasi. Besaran UMK/UMSK Badung 2027 masih menunggu penetapan resmi."
        }
      ]
    },
    "en": {
      "tag": "Regulation",
      "title": "Bali's 2027 minimum wage rises 42.15% to Rp4,559,287; star-hotel minimum set at Rp4,644,907",
      "summary": "Bali Governor Wayan Koster set the 2027 provincial minimum wage (UMP) at Rp4,559,287 per month, up 42.15% from 2026, plus a star-hotel sector minimum of Rp4,644,907. Both take effect on 1 January 2027; Badung has started discussing its 2027 regency wage.",
      "body": [
        {
          "p": "The Bali provincial government set the 2027 Provincial Minimum Wage (UMP) at Rp4,559,287 per month through Bali Governor Decree No. 995/03-M/HK/2026, signed on Friday, 20 November 2026. This is an increase of Rp1,351,828, or 42.15%, from the 2026 UMP of Rp3,207,459, and applies from 1 January 2027."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "The governor also set the 2027 Provincial Sectoral Minimum Wage (UMSP) for star hotels at Rp4,644,907 per month.",
            "According to ANTARA, the decision refers to the minutes of the Provincial Wage Council dated 18 November 2026. The 2027 decent living needs figure (KHL) was set at Rp5,604,481, so the UMP equals 81.35% of KHL.",
            "Badung's Manpower Office scheduled a Wage Council session on Monday, 23 November 2026, for its 2027 regency (UMK) and sectoral (UMSK) wage recommendations; the figures are not yet known.",
            "For comparison, Bali Post reports Badung's 2026 UMK at Rp3,791,002.57 and the 2026 UMSK for 4- and 5-star hotels in Badung at Rp3,828,912.60, the highest in Bali."
          ]
        },
        {
          "h": "What it means for buyers, investors and villa owners"
        },
        {
          "p": "Staff salaries are one of the largest costs of rental villas and hotels. With a minimum-wage increase of this size, operating costs for rental properties in Bali, including South Kuta, will rise from 2027, while Badung's UMK, which is usually higher than the UMP, is still to be set. For buyers of investment villas, Bali Are Property (an independent agency since 2009) recommends asking developers or managers for the staff-cost breakdown in their yield projections and checking that it already uses 2027 wages. Villa owners should review rental rates and staffing before next year."
        },
        {
          "note": "Note: this summary is not legal or investment advice. Badung's 2027 UMK/UMSK is still awaiting official determination."
        }
      ]
    },
    "ru": {
      "tag": "Регулирование",
      "title": "Минимальная зарплата на Бали в 2027 году вырастет на 42,15% до Rp4 559 287; для звёздных отелей — Rp4 644 907",
      "summary": "Губернатор Бали Ваян Костер установил минимальную зарплату провинции (UMP) на 2027 год в Rp4 559 287 в месяц, на 42,15% выше 2026 года, а также отраслевой минимум для звёздных отелей Rp4 644 907. Оба действуют с 1 января 2027 года; Бадунг начал обсуждать свой минимум на 2027 год.",
      "body": [
        {
          "p": "Правительство провинции Бали установило минимальную зарплату провинции (UMP) на 2027 год в размере Rp4 559 287 в месяц решением губернатора Бали № 995/03-M/HK/2026, подписанным в пятницу, 20 ноября 2026 года. Это рост на Rp1 351 828, или 42,15%, по сравнению с UMP 2026 года (Rp3 207 459); новая ставка действует с 1 января 2027 года."
        },
        {
          "h": "Основные факты"
        },
        {
          "ul": [
            "Губернатор также установил отраслевую минимальную зарплату провинции (UMSP) на 2027 год для звёздных отелей — Rp4 644 907 в месяц.",
            "По данным ANTARA, решение основано на протоколе Совета по заработной плате провинции от 18 ноября 2026 года. Прожиточный уровень (KHL) на 2027 год определён в Rp5 604 481, то есть UMP составляет 81,35% KHL.",
            "Управление труда Бадунга назначило заседание Совета по заработной плате на понедельник, 23 ноября 2026 года, для рекомендаций по UMK и UMSK Бадунга на 2027 год; цифры пока неизвестны.",
            "Для сравнения, по данным Bali Post, UMK Бадунга в 2026 году — Rp3 791 002,57, а UMSK для отелей 4 и 5 звёзд в Бадунге — Rp3 828 912,60, самые высокие на Бали."
          ]
        },
        {
          "h": "Что это значит для покупателей, инвесторов и владельцев вилл"
        },
        {
          "p": "Зарплата персонала — одна из крупнейших статей расходов арендных вилл и отелей. При таком росте минимальной зарплаты операционные расходы арендной недвижимости на Бали, включая Южную Куту, вырастут с 2027 года, а UMK Бадунга, обычно выше UMP, ещё предстоит установить. Покупателям инвестиционных вилл Bali Are Property (независимое агентство с 2009 года) советует запрашивать у девелопера или управляющей компании расшифровку расходов на персонал в прогнозе доходности и проверять, что в расчёте уже используются зарплаты 2027 года. Владельцам вилл стоит пересмотреть арендные ставки и штат до следующего года."
        },
        {
          "note": "Примечание: этот обзор не является юридической или инвестиционной консультацией. UMK/UMSK Бадунга на 2027 год ещё ожидают официального утверждения."
        }
      ]
    }
  },
  {
    "slug": "bi-indeks-sewa-apartemen-bali-triwulan-3-2026",
    "date": "2026-11-23",
    "ig": {
      "stat": "+23,18%",
      "statL": "kenaikan tahunan indeks harga sewa apartemen Bali, triwulan III 2026 (BI)",
      "h": "BI: sewa apartemen naik, harga properti komersial turun",
      "pts": [
        "Indeks harga properti komersial Bali turun 6,16% dari triwulan II",
        "Permintaan sewa apartemen, hotel, dan kantor turun 3,52%",
        "Colliers: 41% apartemen Bali di Nusa Dua, 16% di Uluwatu"
      ],
      "arti": "Unit kecil sewaan di Nusa Dua–Uluwatu menarik, tapi persaingan akomodasi ketat: hitung okupansi realistis."
    },
    "sources": [
      {
        "t": "ANTARA News Bali – Segmentasi sewa apartemen saat ini jadi pilihan wisatawan di Bali (20 Nov 2026)",
        "u": "https://bali.antaranews.com/berita/419479/segmentasi-sewa-apartemen-saat-ini-jadi-pilihan-wisatawan-di-bali"
      },
      {
        "t": "detikProperti – Apartemen kalah pamor, vila tetap jadi primadona di Bali (8 Jan 2026)",
        "u": "https://www.detik.com/properti/berita/d-8296895/apartemen-kalah-pamor-vila-tetap-jadi-primadona-di-bali"
      }
    ],
    "id": {
      "tag": "Data Pasar",
      "title": "BI: indeks harga sewa apartemen di Bali naik 23,18%, harga properti komersial turun 6,16% di triwulan III 2026",
      "summary": "Bank Indonesia Bali mencatat indeks harga sewa apartemen naik 23,18% secara tahunan pada triwulan III 2026, sementara indeks harga properti komersial turun 6,16% dibanding triwulan sebelumnya. Permintaan sewa apartemen, hotel, dan kantor turun 3,52%.",
      "body": [
        {
          "p": "Kepala Perwakilan Bank Indonesia Provinsi Bali, Achris Sarwani, di Denpasar pada Jumat, 20 November 2026, menyebut segmen sewa apartemen kini menjadi pilihan wisatawan. Indeks harga sewanya tumbuh 23,18% secara tahunan (yoy) pada triwulan III 2026. Menurut Achris, kondisi ini menandakan perubahan preferensi konsumen."
        },
        {
          "h": "Data triwulan III 2026"
        },
        {
          "ul": [
            "Indeks harga properti komersial di Bali terkontraksi 6,16% dibanding triwulan II 2026; penyesuaian harga masih terjadi di segmen hotel, ritel sewa, dan perkantoran sewa.",
            "Permintaan apartemen sewa, hotel, dan perkantoran sewa tercatat turun 3,52%. Kantor sewa tertekan oleh pergeseran ke ruang kerja yang lebih fleksibel; hotel dan apartemen terdampak ketatnya persaingan penyedia akomodasi dan perubahan pola perjalanan.",
            "Mengutip BPS Bali, ekonomi Bali tumbuh 5,85% pada triwulan III 2026, didorong konsumsi rumah tangga, investasi, pariwisata, dan konstruksi.",
            "Sebagai konteks, data Colliers Indonesia yang dipaparkan Januari 2026 (detikProperti) mencatat sekitar 3.200 unit apartemen di Bali pada 2025: 41% di Nusa Dua, 25% di Canggu, dan 16% di Uluwatu. Permintaan didominasi unit leasehold (hak sewa) 25–35 tahun; studio dan satu kamar paling laku, dan villa tetap mendominasi pasar tinggal lama."
          ]
        },
        {
          "h": "Artinya bagi buyer dan investor"
        },
        {
          "p": "Kenaikan indeks sewa apartemen menunjukkan ada permintaan untuk unit kecil yang harganya lebih terjangkau dari villa, dan lebih dari separuh pasokan apartemen Bali ada di Kuta Selatan (Nusa Dua dan Uluwatu). Namun turunnya permintaan hotel dan apartemen serta koreksi harga properti komersial adalah sinyal persaingan yang ketat. Bali Are Property (agen independen sejak 2009) menyarankan buyer unit sewaan menilai lokasi, sisa masa leasehold, dan pengelola, serta memakai asumsi okupansi yang realistis, bukan angka promosi."
        },
        {
          "note": "Catatan: ringkasan data ini bukan nasihat investasi."
        }
      ]
    },
    "en": {
      "tag": "Market Data",
      "title": "Bank Indonesia: Bali apartment rental price index up 23.18%, commercial property prices down 6.16% in Q3 2026",
      "summary": "Bank Indonesia's Bali office recorded a 23.18% year-on-year rise in the apartment rental price index in Q3 2026, while the commercial property price index fell 6.16% from the previous quarter. Demand for rental apartments, hotels and offices fell 3.52%.",
      "body": [
        {
          "p": "The head of Bank Indonesia's Bali representative office, Achris Sarwani, said in Denpasar on Friday, 20 November 2026, that the apartment rental segment has become a choice for tourists. Its rental price index grew 23.18% year on year (yoy) in Q3 2026. According to Achris, this signals a change in consumer preferences."
        },
        {
          "h": "Q3 2026 data"
        },
        {
          "ul": [
            "Bali's commercial property price index contracted 6.16% compared with Q2 2026; price adjustments continued in the hotel, retail rental and office rental segments.",
            "Demand for rental apartments, hotels and rental offices fell 3.52%. Rental offices were hit by a shift to more flexible workspaces; hotels and apartments were affected by tight competition among accommodation providers and changing travel patterns.",
            "Citing BPS Bali, Bali's economy grew 5.85% in Q3 2026, driven by household consumption, investment, tourism and construction.",
            "For context, Colliers Indonesia data presented in January 2026 (detikProperti) counted about 3,200 apartment units in Bali in 2025: 41% in Nusa Dua, 25% in Canggu and 16% in Uluwatu. Demand is dominated by leasehold units of 25–35 years; studios and one-bedroom units sell best, and villas still dominate the long-stay market."
          ]
        },
        {
          "h": "What it means for buyers and investors"
        },
        {
          "p": "The rise in the apartment rental index shows demand for small units that are more affordable than villas, and more than half of Bali's apartment supply is in South Kuta (Nusa Dua and Uluwatu). However, falling hotel and apartment demand and the correction in commercial property prices signal tight competition. Bali Are Property (an independent agency since 2009) recommends that buyers of rental units assess the location, the remaining leasehold term and the operator, and use realistic occupancy assumptions rather than promotional figures."
        },
        {
          "note": "Note: this data summary is not investment advice."
        }
      ]
    },
    "ru": {
      "tag": "Данные рынка",
      "title": "Банк Индонезии: индекс арендных ставок апартаментов на Бали вырос на 23,18%, цены коммерческой недвижимости снизились на 6,16% в III квартале 2026",
      "summary": "Представительство Банка Индонезии на Бали зафиксировало рост индекса арендных ставок апартаментов на 23,18% в годовом выражении в III квартале 2026 года, тогда как индекс цен коммерческой недвижимости снизился на 6,16% к предыдущему кварталу. Спрос на аренду апартаментов, отели и офисы упал на 3,52%.",
      "body": [
        {
          "p": "Глава представительства Банка Индонезии на Бали Ахрис Сарвани заявил в Денпасаре в пятницу, 20 ноября 2026 года, что сегмент аренды апартаментов стал выбором туристов. Индекс арендных ставок вырос на 23,18% в годовом выражении (yoy) в III квартале 2026 года. По словам Ахриса, это говорит об изменении предпочтений потребителей."
        },
        {
          "h": "Данные за III квартал 2026"
        },
        {
          "ul": [
            "Индекс цен коммерческой недвижимости на Бали снизился на 6,16% по сравнению со II кварталом 2026 года; корректировка цен продолжилась в сегментах отелей, арендной торговой недвижимости и арендных офисов.",
            "Спрос на арендные апартаменты, отели и арендные офисы снизился на 3,52%. На офисы повлиял переход к более гибким рабочим пространствам; на отели и апартаменты — жёсткая конкуренция среди поставщиков жилья и изменение моделей путешествий.",
            "Со ссылкой на BPS Бали: экономика Бали выросла на 5,85% в III квартале 2026 года благодаря потреблению домохозяйств, инвестициям, туризму и строительству.",
            "Для контекста: по данным Colliers Indonesia, представленным в январе 2026 года (detikProperti), в 2025 году на Бали было около 3 200 апартаментов: 41% в Нуса-Дуа, 25% в Чангу и 16% в Улувату. Спрос формируют юниты на праве аренды (leasehold) на 25–35 лет; лучше всего продаются студии и однокомнатные, а на рынке долгосрочного проживания по-прежнему доминируют виллы."
          ]
        },
        {
          "h": "Что это значит для покупателей и инвесторов"
        },
        {
          "p": "Рост индекса аренды апартаментов показывает спрос на небольшие юниты, более доступные, чем виллы, причём более половины предложения апартаментов Бали находится в Южной Куте (Нуса-Дуа и Улувату). Однако снижение спроса на отели и апартаменты и коррекция цен коммерческой недвижимости указывают на жёсткую конкуренцию. Bali Are Property (независимое агентство с 2009 года) советует покупателям арендных юнитов оценивать локацию, оставшийся срок leasehold и управляющую компанию и закладывать реалистичную загрузку, а не рекламные цифры."
        },
        {
          "note": "Примечание: этот обзор данных не является инвестиционной консультацией."
        }
      ]
    }
  },
  {
    "slug": "fodors-no-list-2027-bali-dispar",
    "date": "2026-11-23",
    "ig": {
      "stat": "8",
      "statL": "destinasi di Fodor's No List 2027, salah satunya Bali",
      "h": "Bali masuk Fodor's No List 2027, Dispar: Bali tetap aman",
      "pts": [
        "Alasan: polusi bakar sampah, alih fungsi lahan pertanian, tekanan air",
        "Daftar lain: Amalfi, Kyoto, Edinburgh, Corsica, Sedona, dan lainnya",
        "Dispar Bali: Bali sangat aman dan sangat layak dikunjungi"
      ],
      "arti": "Air, sampah, dan tata ruang makin disorot: cek sumber air dan zonasi sebelum membeli lahan atau villa."
    },
    "sources": [
      {
        "t": "ANTARA News Bali – Disorot media asing, Dinas Pariwisata tegaskan Bali tetap layak dikunjungi (19 Nov 2026)",
        "u": "https://bali.antaranews.com/berita/419383/disorot-media-asing-dinas-pariwisata-tegaskan-bali-tetap-layak-dikunjungi"
      }
    ],
    "id": {
      "tag": "Pasar",
      "title": "Bali masuk Fodor's \"No List 2027\", Dinas Pariwisata tegaskan Bali tetap aman dan layak dikunjungi",
      "summary": "Media perjalanan Fodor's Travel memasukkan Bali ke \"No List 2027\" bersama tujuh destinasi lain, dengan alasan polusi pembakaran sampah, menyusutnya lahan pertanian, dan tekanan pada sumber air. Dinas Pariwisata Bali menegaskan Bali tetap aman.",
      "body": [
        {
          "p": "Fodor's Travel merilis \"No List 2027\" pada November 2026, daftar delapan destinasi yang disarankan untuk dipertimbangkan ulang sebagai tujuan wisata pada 2027. Bali termasuk di dalamnya, bersama Riviera Albania, Pantai Amalfi (Italia), Corsica (Prancis), Edinburgh (Skotlandia), Kyoto (Jepang), Kawasan Konservasi Ngorongoro (Tanzania), dan Sedona, Arizona (AS)."
        },
        {
          "h": "Alasan dan tanggapan"
        },
        {
          "ul": [
            "Untuk Bali, Fodor's menyoroti polusi udara dari pembakaran sampah, menyusutnya lahan pertanian akibat alih fungsi lahan, dan tekanan terhadap sumber daya air.",
            "Kepala Dinas Pariwisata Bali I Wayan Sumarajaya di Denpasar, Kamis (19/11), menegaskan Bali sangat aman, sangat layak dikunjungi, dan tetap salah satu destinasi terbaik dunia.",
            "Menurutnya, pemerintah dan pelaku industri sudah menangani isu lingkungan, pengelolaan sampah, dan kemacetan. Ia juga menyebut sejumlah penghargaan World Travel Awards 2026 tingkat Asia untuk Bali, antara lain Asia's Leading Wedding Destination dan Asia's Leading Green Resort.",
            "Sumarajaya menegaskan pertumbuhan pariwisata harus diimbangi tata kelola yang lebih baik, perlindungan alam, dan pelestarian budaya sesuai visi Nangun Sat Kerthi Loka Bali."
          ]
        },
        {
          "h": "Artinya bagi buyer dan investor"
        },
        {
          "p": "Daftar seperti ini lebih memengaruhi persepsi daripada data kunjungan, tetapi isu yang diangkat, yaitu air, sampah, dan alih fungsi lahan, juga yang mendorong pengetatan izin dan tata ruang di Bali. Bagi buyer, ini pengingat untuk memeriksa sumber air (PDAM atau sumur bor berizin), pengelolaan limbah, dan zonasi sebelum membeli lahan atau villa, terutama di area yang berkembang cepat seperti Kuta Selatan dan Kuta Utara. Bali Are Property (agen independen sejak 2009) melihat properti dengan izin dan infrastruktur dasar yang jelas akan makin bernilai bila aturan terus diperketat."
        }
      ]
    },
    "en": {
      "tag": "Market",
      "title": "Bali makes Fodor's \"No List 2027\"; Tourism Office insists Bali remains safe and worth visiting",
      "summary": "Travel media Fodor's Travel put Bali on its \"No List 2027\" alongside seven other destinations, citing air pollution from waste burning, shrinking farmland and pressure on water resources. Bali's Tourism Office insists the island remains safe.",
      "body": [
        {
          "p": "Fodor's Travel published its \"No List 2027\" in November 2026, a list of eight destinations travellers are advised to reconsider for 2027. Bali is on it, together with the Albanian Riviera, the Amalfi Coast (Italy), Corsica (France), Edinburgh (Scotland), Kyoto (Japan), the Ngorongoro Conservation Area (Tanzania) and Sedona, Arizona (USA)."
        },
        {
          "h": "Reasons and response"
        },
        {
          "ul": [
            "For Bali, Fodor's highlighted air pollution from waste burning, shrinking farmland due to land conversion, and pressure on water resources.",
            "The head of the Bali Tourism Office, I Wayan Sumarajaya, said in Denpasar on Thursday (19/11) that Bali is very safe, very much worth visiting, and still one of the world's best destinations.",
            "He said the government and industry have been addressing the environment, waste management and traffic congestion. He also cited several 2026 World Travel Awards (Asia) for Bali, including Asia's Leading Wedding Destination and Asia's Leading Green Resort.",
            "Sumarajaya stressed that tourism growth must be matched by better governance, protection of nature and preservation of culture, in line with the Nangun Sat Kerthi Loka Bali vision."
          ]
        },
        {
          "h": "What it means for buyers and investors"
        },
        {
          "p": "Lists like this affect perception more than visitor data, but the issues raised (water, waste and land conversion) are the same ones driving tighter permits and spatial planning in Bali. For buyers, it is a reminder to check the water source (PDAM mains or a licensed borehole), waste management and zoning before buying land or a villa, especially in fast-growing areas such as South Kuta and North Kuta. Bali Are Property (an independent agency since 2009) expects properties with clear permits and basic infrastructure to become more valuable as rules keep tightening."
        }
      ]
    },
    "ru": {
      "tag": "Рынок",
      "title": "Бали попал в «No List 2027» Fodor's; туристическое управление настаивает, что остров безопасен и достоин посещения",
      "summary": "Туристическое издание Fodor's Travel включило Бали в «No List 2027» вместе с семью другими направлениями, указав на загрязнение воздуха от сжигания мусора, сокращение сельхозугодий и нагрузку на водные ресурсы. Туристическое управление Бали заявляет, что остров остаётся безопасным.",
      "body": [
        {
          "p": "Fodor's Travel опубликовал «No List 2027» в ноябре 2026 года — список из восьми направлений, поездки в которые на 2027 год предлагается пересмотреть. В него вошёл Бали, а также Албанская Ривьера, Амальфитанское побережье (Италия), Корсика (Франция), Эдинбург (Шотландия), Киото (Япония), заповедник Нгоронгоро (Танзания) и Седона, Аризона (США)."
        },
        {
          "h": "Причины и ответ"
        },
        {
          "ul": [
            "Для Бали Fodor's указал на загрязнение воздуха от сжигания мусора, сокращение сельхозугодий из-за смены назначения земель и нагрузку на водные ресурсы.",
            "Глава туристического управления Бали И Ваян Сумараджая заявил в Денпасаре в четверг (19/11), что Бали очень безопасен, очень достоин посещения и остаётся одним из лучших направлений мира.",
            "По его словам, власти и отрасль уже занимаются экологией, обращением с отходами и пробками. Он также упомянул ряд азиатских наград World Travel Awards 2026 для Бали, в том числе Asia's Leading Wedding Destination и Asia's Leading Green Resort.",
            "Сумараджая подчеркнул, что рост туризма должен сопровождаться лучшим управлением, защитой природы и сохранением культуры в соответствии с концепцией Nangun Sat Kerthi Loka Bali."
          ]
        },
        {
          "h": "Что это значит для покупателей и инвесторов"
        },
        {
          "p": "Подобные списки влияют скорее на восприятие, чем на данные о прибытиях, но поднятые темы — вода, мусор и смена назначения земель — те же, что ведут к ужесточению разрешений и территориального планирования на Бали. Для покупателей это напоминание проверять источник воды (водопровод PDAM или скважину с разрешением), утилизацию отходов и зонирование перед покупкой земли или виллы, особенно в быстро растущих районах, таких как Южная и Северная Кута. Bali Are Property (независимое агентство с 2009 года) ожидает, что объекты с понятными разрешениями и базовой инфраструктурой будут дорожать по мере ужесточения правил."
        }
      ]
    }
  },
  {
    "slug": "satpol-pp-badung-hentikan-event-vila-seminyak",
    "date": "2026-11-23",
    "ig": {
      "stat": "80 dB",
      "statL": "kebisingan terukur warga; batas kawasan 70 dB(A)",
      "h": "Satpol PP Badung hentikan event di villa Seminyak",
      "pts": [
        "KBLI villa tidak mencakup event maupun minuman beralkohol",
        "Pemilik diminta mengurus izin tambahan dan SLF",
        "Dilarang event, DJ, prewedding, dan aktivitas bising"
      ],
      "arti": "Beli villa untuk usaha? Pastikan KBLI, PBG, dan SLF sesuai kegiatannya agar tidak dihentikan."
    },
    "sources": [
      {
        "t": "Bali Post – Diduga vila disulap jadi THM, Satpol PP Badung hentikan aktivitas akomodasi di Seminyak (19 Nov 2026)",
        "u": "https://www.balipost.com/news/2026/11/19/598289/Diduga-Vila-Disulap-Jadi-THM,...html"
      }
    ],
    "id": {
      "tag": "Regulasi",
      "title": "Diduga jadi tempat hiburan, Satpol PP Badung hentikan event di sebuah villa di Seminyak",
      "summary": "Tim perizinan terpadu Badung menghentikan aktivitas event di sebuah villa di Jalan Abimanyu, Seminyak, pada 19 November 2026 setelah keluhan kebisingan warga. KBLI villa itu tidak mencakup event dan minuman beralkohol; pemilik diminta mengurus izin tambahan dan SLF.",
      "body": [
        {
          "p": "Sebuah villa di Jalan Abimanyu, Seminyak, Kuta, diduga beroperasi seperti tempat hiburan malam (THM) dan mengganggu warga. Warga dan pemilik villa di sekitarnya mengadu ke Satpol PP Badung pada 10 September 2026. Menurut Bali Post, villa itu disebut milik WNA asal Irlandia dan kebisingannya dikeluhkan sejak 2021."
        },
        {
          "h": "Fakta penindakan"
        },
        {
          "ul": [
            "Pengukuran warga dari rumahnya mencatat kebisingan sekitar 80 desibel, di atas batas 70 dB(A) untuk kawasan tersebut. Sejumlah event disebut digelar tanpa izin keramaian dari kepolisian.",
            "Kamis (19/11), tim perizinan terpadu Badung sebagai leading sector bersama DLHK, Dinas PU, Satpol PP bidang pariwisata, dan Dinas Pariwisata meninjau lokasi dan menghentikan aktivitas karena ada event yang menimbulkan kebisingan.",
            "Menurut I Wayan Sukanta, Pol PP Ahli Madya bidang penegakan perda yang ditugaskan Kasatpol PP Badung IGK Suryanegara, KBLI villa tersebut tidak mencakup kegiatan event dan tidak mencantumkan minuman beralkohol.",
            "Selama izin belum lengkap, tidak boleh ada event, DJ, prewedding, atau kegiatan yang menimbulkan suara. Pemilik diminta mengurus izin di luar izin villa yang sudah dimiliki, termasuk Sertifikat Laik Fungsi (SLF). Petugas menjadwalkan pengecekan lanjutan minggu berikutnya."
          ]
        },
        {
          "h": "Artinya bagi buyer dan pemilik villa"
        },
        {
          "p": "Kasus ini menunjukkan izin villa tidak otomatis mencakup semua kegiatan usaha. Event, pesta, atau penjualan minuman beralkohol butuh KBLI dan izin sendiri, dan bangunan perlu SLF. Bagi calon buyer villa yang akan disewakan atau dipakai untuk acara, Bali Are Property (agen independen sejak 2009) menyarankan memeriksa KBLI di OSS, PBG, SLF, dan riwayat keluhan lingkungan sebelum transaksi, serta menanyakan kepada banjar setempat. Villa dengan izin yang cocok dengan rencana usahanya lebih aman dan lebih mudah dijual kembali."
        },
        {
          "note": "Catatan: ringkasan berita ini bukan nasihat hukum. Untuk kasus tertentu, konsultasikan dengan notaris/PPAT, konsultan perizinan, atau instansi terkait."
        }
      ]
    },
    "en": {
      "tag": "Regulation",
      "title": "Suspected of operating as a nightlife venue, a Seminyak villa has its events halted by Badung's Satpol PP",
      "summary": "Badung's integrated permit team halted event activity at a villa on Jalan Abimanyu, Seminyak, on 19 November 2026 after residents complained about noise. The villa's KBLI business code does not cover events or alcohol; the owner was told to obtain additional permits and an SLF.",
      "body": [
        {
          "p": "A villa on Jalan Abimanyu, Seminyak, Kuta, is suspected of operating like a nightlife venue (THM) and disturbing residents. Residents and nearby villa owners complained to Badung's Public Order Agency (Satpol PP) on 10 September 2026. According to Bali Post, the villa is reportedly owned by an Irish national, and its noise has been the subject of complaints since 2021."
        },
        {
          "h": "Enforcement facts"
        },
        {
          "ul": [
            "Residents' own measurement from a home recorded about 80 decibels, above the 70 dB(A) limit for the area. Several events were reportedly held without a police crowd permit.",
            "On Thursday (19/11), Badung's integrated permit team, as lead sector, together with the Environment and Sanitation Agency (DLHK), the Public Works Agency, Satpol PP's tourism unit and the Tourism Office inspected the site and halted activity because an event causing noise was being held.",
            "According to I Wayan Sukanta, a senior Satpol PP officer for bylaw enforcement assigned by Badung Satpol PP head IGK Suryanegara, the villa's KBLI does not cover events and does not list alcoholic beverages.",
            "Until permits are complete, no events, DJs, pre-wedding shoots or other noisy activities are allowed. The owner was told to obtain permits beyond the existing villa permit, including a Certificate of Building Worthiness (SLF). Officers scheduled a follow-up check for the following week."
          ]
        },
        {
          "h": "What it means for buyers and villa owners"
        },
        {
          "p": "This case shows that a villa permit does not automatically cover every business activity. Events, parties or selling alcohol need their own KBLI and permits, and the building needs an SLF. For buyers of villas to be rented out or used for events, Bali Are Property (an independent agency since 2009) recommends checking the KBLI in the OSS system, the PBG, the SLF and any history of neighbourhood complaints before the transaction, and asking the local banjar. A villa whose permits match its business plan is safer and easier to resell."
        },
        {
          "note": "Note: this news summary is not legal advice. For specific cases, consult a notary/PPAT, a licensing consultant, or the relevant authority."
        }
      ]
    },
    "ru": {
      "tag": "Регулирование",
      "title": "Сатпол ПП Бадунга остановила мероприятия на вилле в Семиньяке, подозреваемой в работе как ночной клуб",
      "summary": "Объединённая разрешительная группа Бадунга 19 ноября 2026 года остановила проведение мероприятий на вилле на улице Абиманью в Семиньяке после жалоб жителей на шум. Код деятельности KBLI виллы не охватывает мероприятия и алкоголь; владельцу велено оформить дополнительные разрешения и SLF.",
      "body": [
        {
          "p": "Вилла на улице Абиманью в Семиньяке (Кута) подозревается в работе как место ночных развлечений (THM) и мешает жителям. Жители и владельцы соседних вилл пожаловались в службу общественного порядка Бадунга (Satpol PP) 10 сентября 2026 года. По данным Bali Post, вилла, как сообщается, принадлежит гражданину Ирландии, а жалобы на шум поступают с 2021 года."
        },
        {
          "h": "Факты проверки"
        },
        {
          "ul": [
            "Собственный замер жителей из дома показал около 80 децибел при норме 70 дБ(А) для района. Ряд мероприятий, по сообщениям, проводился без разрешения полиции на массовые мероприятия.",
            "В четверг (19/11) объединённая разрешительная группа Бадунга (ведущий орган) вместе с управлением экологии и санитарии (DLHK), управлением общественных работ, туристическим отделом Satpol PP и управлением туризма проверила объект и остановила деятельность, так как там проходило шумное мероприятие.",
            "По словам И Ваяна Суканты, старшего сотрудника Satpol PP по исполнению местных законов, назначенного главой Satpol PP Бадунга IGK Сурьянегарой, KBLI виллы не охватывает проведение мероприятий и не включает алкогольные напитки.",
            "Пока разрешения не оформлены, запрещены мероприятия, DJ, предсвадебные съёмки и любая шумная деятельность. Владельцу велено получить разрешения помимо уже имеющегося разрешения на виллу, в том числе сертификат пригодности здания к эксплуатации (SLF). Повторная проверка назначена на следующую неделю."
          ]
        },
        {
          "h": "Что это значит для покупателей и владельцев вилл"
        },
        {
          "p": "Случай показывает, что разрешение на виллу не охватывает автоматически любую коммерческую деятельность. Для мероприятий, вечеринок или продажи алкоголя нужны отдельные KBLI и разрешения, а зданию — SLF. Покупателям вилл под аренду или мероприятия Bali Are Property (независимое агентство с 2009 года) советует до сделки проверить KBLI в системе OSS, PBG, SLF и историю жалоб соседей, а также поговорить с местным банджаром. Вилла, разрешения которой соответствуют бизнес-плану, безопаснее и легче перепродаётся."
        },
        {
          "note": "Примечание: этот обзор новостей не является юридической консультацией. В конкретных случаях обратитесь к нотариусу/PPAT, консультанту по лицензированию или в соответствующее ведомство."
        }
      ]
    }
  },
  {
    "slug": "kadin-bali-tol-gilimanuk-mengwi-bandara-buleleng",
    "date": "2026-11-23",
    "ig": {
      "stat": "5–6 jam",
      "statL": "antrean di Pelabuhan Gilimanuk–Ketapang menurut Kadin Bali",
      "h": "Kadin Bali desak percepat Tol Gilimanuk–Mengwi",
      "pts": [
        "Tol masuk PSN; dilelang ulang setelah perjanjian lama diakhiri 2023",
        "Rencana 3 seksi: Gilimanuk–Pekutatan–Soka–Mengwi",
        "Kadin juga usul bandara baru di Buleleng untuk kargo"
      ],
      "arti": "Lahan koridor Tabanan–Jembrana prospektif jangka panjang, tol belum dibangun: jangan bayar premi berlebih."
    },
    "sources": [
      {
        "t": "ANTARA News Bali – Kadin Bali usul percepatan realisasi Tol Gilimanuk-Mengwi dan Bandara Buleleng (20 Nov 2026)",
        "u": "https://bali.antaranews.com/berita/419455/kadin-bali-usul-percepatan-realisasi-tol-gilimanuk-mengwi-dan-bandara-buleleng"
      },
      {
        "t": "Petromindo – Bali's longest toll road project to be re-tendered after previous deal collapses (19 Feb 2026)",
        "u": "https://www.petromindo.com/news/article/bali-s-longest-toll-road-project-to-be-re-tendered-after-previous-deal-collapses"
      }
    ],
    "id": {
      "tag": "Infrastruktur",
      "title": "Kadin Bali desak percepatan Tol Gilimanuk–Mengwi dan bandara di Buleleng",
      "summary": "Kadin Bali meminta pembangunan Tol Gilimanuk–Mengwi dan bandara baru di Buleleng dipercepat untuk memperlancar logistik. Tol sepanjang tiga seksi ini berstatus Proyek Strategis Nasional dan sedang disiapkan untuk lelang ulang.",
      "body": [
        {
          "p": "Wakil Ketua Bidang Organisasi Kadin Bali, Agung Bagus Tri Candra Arka, dalam Musyawarah Wilayah VI ALFI (asosiasi logistik dan forwarder) Bali di Badung, Jumat, 20 November 2026, meminta pembangunan Tol Gilimanuk–Mengwi dan bandara di Bali utara dipercepat. Menurutnya, tol adalah satu-satunya solusi agar distribusi barang lebih lancar."
        },
        {
          "h": "Fakta utama"
        },
        {
          "ul": [
            "Kadin menyebut antrean di Pelabuhan Gilimanuk–Ketapang bisa 5–6 jam, dan perjalanan Denpasar–Gilimanuk dengan angkutan umum 4–5 jam. Menambah dermaga dinilai tidak cukup tanpa akses jalan kedua.",
            "Kadin mendukung bandara baru di Buleleng untuk kargo udara karena Bandara Ngurah Rai dinilai sulit diperluas (menjorok ke laut dan padat), serta mengusulkan tol laut lewat Pelabuhan Benoa dari Surabaya.",
            "Latar belakang (Petromindo, Februari 2026): Kementerian PU menyiapkan lelang ulang paket tol ini setelah perjanjian pengusahaan jalan tol yang lama diakhiri pada 3 Agustus 2023 karena pengadaan lahan dan financial close gagal. Tol ini Proyek Strategis Nasional (Permenko Perekonomian No. 16/2025).",
            "Rencananya melintasi 3 kabupaten, 13 kecamatan, dan 58 desa dalam 3 seksi: Gilimanuk–Pekutatan 53,6 km, Pekutatan–Soka 24,3 km, dan Soka–Mengwi 18,9 km."
          ]
        },
        {
          "h": "Artinya bagi buyer dan pemilik lahan"
        },
        {
          "p": "Tol Gilimanuk–Mengwi akan memperpendek akses ke Tabanan dan Jembrana, sehingga lahan di sekitar koridornya punya prospek jangka panjang. Namun proyek ini belum punya investor baru dan belum dibangun. Bali Are Property (agen independen sejak 2009) menyarankan buyer tidak membayar premi besar hanya karena label \"dekat rencana tol\", dan memastikan lahan tidak masuk trase yang akan dibebaskan. Untuk Kuta Selatan, dampaknya tidak langsung, tetapi logistik yang lebih lancar bisa menekan biaya bahan bangunan dan pasokan di seluruh Bali."
        }
      ]
    },
    "en": {
      "tag": "Infrastructure",
      "title": "Kadin Bali urges faster Gilimanuk–Mengwi toll road and an airport in Buleleng",
      "summary": "The Bali Chamber of Commerce (Kadin Bali) has asked for faster construction of the Gilimanuk–Mengwi toll road and a new airport in Buleleng to ease logistics. The three-section toll road is a National Strategic Project being prepared for re-tender.",
      "body": [
        {
          "p": "Kadin Bali's deputy chairman for organisation, Agung Bagus Tri Candra Arka, speaking at the 6th Regional Meeting of ALFI Bali (the logistics and forwarders association) in Badung on Friday, 20 November 2026, asked for faster construction of the Gilimanuk–Mengwi toll road and an airport in northern Bali. He said the toll road is the only solution for smoother distribution of goods."
        },
        {
          "h": "Key facts"
        },
        {
          "ul": [
            "Kadin says queues at the Gilimanuk–Ketapang port can reach 5–6 hours, and the Denpasar–Gilimanuk trip by public transport takes 4–5 hours. Adding berths is not seen as enough without a second road access.",
            "Kadin backs a new airport in Buleleng for air cargo, as Ngurah Rai Airport is seen as hard to expand (it juts into the sea and is busy), and proposed a sea toll route via Benoa Port from Surabaya.",
            "Background (Petromindo, February 2026): the Ministry of Public Works is preparing to re-tender the toll road package after the previous toll road concession agreement was terminated on 3 August 2023 because land acquisition and financial close failed. The road is a National Strategic Project (Coordinating Minister for Economic Affairs Regulation No. 16/2025).",
            "It is planned to cross 3 regencies, 13 districts and 58 villages in 3 sections: Gilimanuk–Pekutatan 53.6 km, Pekutatan–Soka 24.3 km and Soka–Mengwi 18.9 km."
          ]
        },
        {
          "h": "What it means for buyers and landowners"
        },
        {
          "p": "The Gilimanuk–Mengwi toll road would shorten access to Tabanan and Jembrana, so land around its corridor has long-term prospects. However, the project has no new investor yet and has not been built. Bali Are Property (an independent agency since 2009) advises buyers not to pay a large premium just for a \"near the planned toll road\" label, and to make sure the land is not on the route to be acquired. For South Kuta the impact is indirect, but smoother logistics could lower the cost of building materials and supplies across Bali."
        }
      ]
    },
    "ru": {
      "tag": "Инфраструктура",
      "title": "Kadin Bali призывает ускорить платную трассу Гилиманук–Менгви и аэропорт в Булеленге",
      "summary": "Торгово-промышленная палата Бали (Kadin Bali) призвала ускорить строительство платной трассы Гилиманук–Менгви и нового аэропорта в Булеленге для улучшения логистики. Трасса из трёх участков имеет статус национального стратегического проекта и готовится к повторному тендеру.",
      "body": [
        {
          "p": "Заместитель председателя Kadin Bali по организационным вопросам Агунг Багус Три Чандра Арка на VI региональном собрании ALFI Bali (ассоциации логистических и экспедиторских компаний) в Бадунге в пятницу, 20 ноября 2026 года, призвал ускорить строительство платной трассы Гилиманук–Менгви и аэропорта на севере Бали. По его словам, трасса — единственное решение для более плавной доставки грузов."
        },
        {
          "h": "Основные факты"
        },
        {
          "ul": [
            "По данным Kadin, очереди в порту Гилиманук–Кетапанг достигают 5–6 часов, а поездка Денпасар–Гилиманук на общественном транспорте занимает 4–5 часов. Добавление причалов не решит проблему без второй дороги.",
            "Kadin поддерживает новый аэропорт в Булеленге для авиагрузов, так как аэропорт Нгурах-Рай сложно расширить (он выдаётся в море и перегружен), и предложил морской маршрут через порт Беноа из Сурабаи.",
            "Предыстория (Petromindo, февраль 2026): Министерство общественных работ готовит повторный тендер по трассе после расторжения прежнего концессионного соглашения 3 августа 2023 года из-за срыва изъятия земли и финансового закрытия. Трасса — национальный стратегический проект (постановление координирующего министра экономики № 16/2025).",
            "Она должна пройти через 3 округа, 13 районов и 58 деревень тремя участками: Гилиманук–Пекутатан 53,6 км, Пекутатан–Сока 24,3 км и Сока–Менгви 18,9 км."
          ]
        },
        {
          "h": "Что это значит для покупателей и владельцев земли"
        },
        {
          "p": "Трасса Гилиманук–Менгви сократит путь в Табанан и Джембрану, поэтому у земли вдоль её коридора есть долгосрочные перспективы. Однако у проекта пока нет нового инвестора, и он не построен. Bali Are Property (независимое агентство с 2009 года) советует не переплачивать только за ярлык «рядом с планируемой трассой» и убедиться, что участок не попадает в полосу изъятия. Для Южной Куты влияние косвенное, но более плавная логистика может снизить стоимость стройматериалов и поставок по всему Бали."
        }
      ]
    }
  },
  {
    "slug": "bus-listrik-trans-sarbagita-gwk-jimbaran",
    "date": "2026-11-16",
    "ig": {
      "stat": "Gratis",
      "statL": "1 tahun: bus listrik GOR Ngurah Rai–Jimbaran–GWK",
      "h": "Bus listrik gratis Denpasar–Jimbaran–GWK mulai jalan",
      "pts": [
        "11 bus listrik (10 beroperasi, 1 cadangan), dioperasikan DAMRI",
        "Lewat Dewa Ruci, Kedonganan, Jimbaran, kampus Unud, sampai GWK",
        "Diluncurkan 9 Nov 2026, keberangkatan pertama 06.15 Wita"
      ],
      "arti": "Akses angkutan umum ke Jimbaran dan GWK membaik, nilai tambah bagi rumah, kos, dan villa dekat jalurnya."
    },
    "sources": [
      {
        "t": "ANTARA News Bali – Melaju tanpa emisi: gaya hidup baru anak muda Bali dengan bus listrik (9 Nov 2026)",
        "u": "https://bali.antaranews.com/berita/418415/melaju-tanpa-emisi-gaya-hidup-baru-anak-muda-bali-dengan-bus-listrik"
      },
      {
        "t": "Bali.live – Free electric buses now connect Denpasar and GWK (9 Nov 2026)",
        "u": "https://bali.live/p/free-electric-buses-launched-between-denpasar-and-gwk"
      },
      {
        "t": "What's New Indonesia – Bali launches free electric Trans Sarbagita bus service for one year (11 Nov 2026)",
        "u": "https://whatsnewindonesia.com/bali/bali-launches-free-electric-trans-sarbagita-bus-service-for-one-year"
      }
    ],
    "id": {
      "tag": "Infrastruktur",
      "title": "Bus listrik Trans Sarbagita gratis setahun: GOR Ngurah Rai–Jimbaran–GWK",
      "summary": "Gubernur Bali Wayan Koster meluncurkan 11 bus listrik Trans Sarbagita pada 9 November 2026. Rute GOR Ngurah Rai–GWK melewati Kedonganan, Jimbaran, dan kampus Unud, gratis selama satu tahun uji coba.",
      "body": [
        {
          "p": "Pemprov Bali mulai mengoperasikan bus listrik Trans Sarbagita pada 9 November 2026. Peluncuran dilakukan Gubernur Wayan Koster di area parkir utara GOR Ngurah Rai, Denpasar. Bus dioperasikan Perum DAMRI dan gratis selama masa uji coba satu tahun; penumpang tetap menempelkan kartu uang elektronik agar jumlah penumpang tercatat."
        },
        {
          "h": "Fakta layanan"
        },
        {
          "ul": [
            "11 bus listrik buatan Hyundai dari kerja sama dengan Pemerintah Korea Selatan: 10 beroperasi setiap hari, 1 cadangan.",
            "Rute GOR Ngurah Rai–GWK: Renon (Bajra Sandhi), Jalan Sudirman, Bypass Ngurah Rai, Simpang Dewa Ruci, Kelan, Kedonganan, Jimbaran, kampus Universitas Udayana, hingga GWK. Rute ini tidak masuk terminal bandara, pusat Kuta, atau Nusa Dua.",
            "20 perjalanan per hari mulai pukul 06.15 Wita; tiap bus berkapasitas 20 kursi plus sekitar 10 penumpang berdiri.",
            "Menurut ANTARA, nilai proyek sekitar Rp50 miliar: Rp45,6 miliar untuk bus dan Rp5 miliar untuk fasilitas pengisian daya. Biaya energi operasional disebut lebih hemat lebih dari 60% dibanding kendaraan BBM."
          ]
        },
        {
          "h": "Artinya bagi buyer dan investor"
        },
        {
          "p": "Jimbaran dan kawasan GWK di gerbang Bukit kini terhubung angkutan umum gratis ke pusat Denpasar. Bagi pemilik rumah sewa, kos, dan villa di sekitar Kedonganan, Jimbaran, dan kampus Unud, jalur ini menambah daya tarik bagi penyewa pelajar dan pekerja. Dampaknya pada harga masih terbatas karena frekuensinya belum tinggi dan rutenya belum masuk Ungasan atau Nusa Dua, tetapi kedekatan dengan halte layak dicatat saat menilai lokasi. Bali Are Property (agen independen sejak 2009) akan memantau apakah rute ini diperpanjang setelah masa uji coba."
        }
      ]
    },
    "en": {
      "tag": "Infrastructure",
      "title": "Free Trans Sarbagita electric buses for one year: GOR Ngurah Rai–Jimbaran–GWK",
      "summary": "Bali Governor Wayan Koster launched 11 Trans Sarbagita electric buses on 9 November 2026. The GOR Ngurah Rai–GWK route passes Kedonganan, Jimbaran and the Udayana University campus and is free during a one-year trial.",
      "body": [
        {
          "p": "The Bali provincial government began running Trans Sarbagita electric buses on 9 November 2026. Governor Wayan Koster launched the service at the northern car park of GOR Ngurah Rai in Denpasar. The buses are operated by state-owned Perum DAMRI and are free during the one-year trial; passengers still tap an e-money card so ridership can be counted."
        },
        {
          "h": "Service facts"
        },
        {
          "ul": [
            "11 Hyundai electric buses from cooperation with the South Korean government: 10 run daily, 1 is a backup.",
            "GOR Ngurah Rai–GWK route: Renon (Bajra Sandhi), Jalan Sudirman, the Ngurah Rai Bypass, Dewa Ruci junction, Kelan, Kedonganan, Jimbaran, the Udayana University campus and GWK. It does not enter the airport terminals, central Kuta or Nusa Dua.",
            "20 trips a day from 06:15 WITA; each bus has 20 seats plus room for about 10 standing passengers.",
            "According to ANTARA, the project is worth about IDR 50 billion: IDR 45.6 billion for the buses and IDR 5 billion for charging facilities. Operating energy costs are said to be more than 60% lower than for fuel vehicles."
          ]
        },
        {
          "h": "What it means for buyers and investors"
        },
        {
          "p": "Jimbaran and the GWK area at the gateway to the Bukit are now linked to central Denpasar by free public transport. For owners of rental houses, boarding rooms (kos) and villas around Kedonganan, Jimbaran and the Udayana campus, the route adds appeal for student and worker tenants. The price impact is still limited because frequency is not yet high and the route does not reach Ungasan or Nusa Dua, but proximity to a stop is worth noting when assessing a location. Bali Are Property (an independent agency since 2009) will watch whether the route is extended after the trial."
        }
      ]
    },
    "ru": {
      "tag": "Инфраструктура",
      "title": "Бесплатные электробусы Trans Sarbagita на год: GOR Нгурах-Рай – Джимбаран – GWK",
      "summary": "Губернатор Бали Ваян Костер 9 ноября 2026 года запустил 11 электробусов Trans Sarbagita. Маршрут GOR Нгурах-Рай – GWK проходит через Кедонганан, Джимбаран и кампус Университета Удаяна и бесплатен в течение годового тестового периода.",
      "body": [
        {
          "p": "Правительство провинции Бали 9 ноября 2026 года запустило электробусы Trans Sarbagita. Губернатор Ваян Костер открыл движение на северной парковке GOR Нгурах-Рай в Денпасаре. Перевозчик — государственная компания Perum DAMRI; в течение годового тестового периода проезд бесплатный, но пассажиры прикладывают карту электронных денег, чтобы вести учёт."
        },
        {
          "h": "Факты о маршруте"
        },
        {
          "ul": [
            "11 электробусов Hyundai, полученных в рамках сотрудничества с правительством Южной Кореи: 10 работают ежедневно, 1 резервный.",
            "Маршрут GOR Нгурах-Рай – GWK: Ренон (Баджра Сандхи), улица Судирман, байпас Нгурах-Рай, развязка Дева Ручи, Келан, Кедонганан, Джимбаран, кампус Университета Удаяна и GWK. Терминалы аэропорта, центр Кута и Нуса-Дуа в маршрут не входят.",
            "20 рейсов в день с 06:15 по местному времени; в каждом автобусе 20 сидячих мест и около 10 стоячих.",
            "По данным ANTARA, стоимость проекта — около 50 млрд рупий: 45,6 млрд на автобусы и 5 млрд на зарядную инфраструктуру. Расходы на энергию, по оценке, более чем на 60% ниже, чем у машин на топливе."
          ]
        },
        {
          "h": "Что это значит для покупателей и инвесторов"
        },
        {
          "p": "Джимбаран и район GWK у въезда на Букит теперь связаны с центром Денпасара бесплатным общественным транспортом. Для владельцев сдаваемых домов, комнат (кос) и вилл в районе Кедонгана, Джимбарана и кампуса Удаяна маршрут повышает привлекательность для арендаторов-студентов и работников. Влияние на цены пока ограничено: частота рейсов невысока, а маршрут не доходит до Унгасана и Нуса-Дуа, но близость к остановке стоит учитывать при оценке локации. Bali Are Property (независимое агентство с 2009 года) будет следить, продлят ли маршрут после тестового периода."
        }
      ]
    }
  },
  {
    "slug": "ekonomi-bali-triwulan-3-2026-bandara-oktober",
    "date": "2026-11-16",
    "ig": {
      "stat": "5,85%",
      "statL": "pertumbuhan ekonomi Bali triwulan III 2026",
      "h": "Ekonomi Bali tumbuh 5,85%, bandara 19,7 juta penumpang",
      "pts": [
        "Sektor akomodasi & makan-minum tumbuh 6,23%",
        "Oktober: 2,1 juta penumpang di Ngurah Rai, naik 2,5% dari September",
        "BI Bali proyeksikan ekonomi Bali 2026 tumbuh 5,9%"
      ],
      "arti": "Permintaan wisata tetap kuat menjelang Nataru, kabar baik bagi pemilik villa sewa yang berizin."
    },
    "sources": [
      {
        "t": "ANTARA News Bali – BI: Konsumsi masyarakat jadi kontributor utama pertumbuhan ekonomi Bali di triwulan IV (9 Nov 2026)",
        "u": "https://bali.antaranews.com/berita/418403/bi-konsumsi-masyarakat-jadi-kontributor-utama-pertumbuhan-ekonomi-bali-di-triwulan-iv"
      },
      {
        "t": "ANTARA News Bali – Lalu lintas penumpang di Bandara Ngurah Rai pada Oktober naik 2,5 persen (13 Nov 2026)",
        "u": "https://bali.antaranews.com/berita/418911/lalu-lintas-penumpang-di-bandara-ngurah-rai-pada-oktober-naik-25-persen"
      }
    ],
    "id": {
      "tag": "Data Pasar",
      "title": "Ekonomi Bali tumbuh 5,85% di triwulan III 2026, Bandara Ngurah Rai layani 19,7 juta penumpang hingga Oktober",
      "summary": "Bank Indonesia Bali mencatat ekonomi Bali tumbuh 5,85% pada triwulan III 2026, dengan sektor akomodasi dan makan-minum tumbuh 6,23%. Bandara Ngurah Rai melayani 2,1 juta penumpang pada Oktober, naik 2,5% dari September.",
      "body": [
        {
          "p": "Menurut Kepala Perwakilan Bank Indonesia Provinsi Bali Achris Sarwani (ANTARA, 9 November 2026), ekonomi Bali tumbuh 5,85% pada triwulan III 2026, naik dari 5,78% pada triwulan sebelumnya. Sektor akomodasi dan makan-minum tumbuh 6,23% berkat kenaikan kunjungan wisatawan. Realisasi belanja proyek konstruksi APBN dan APBD mencapai Rp344 miliar, hampir dua kali lipat dari Rp186 miliar pada periode pembanding. BI memperkirakan pertumbuhan tetap tinggi di triwulan IV dan memproyeksikan ekonomi Bali 2026 tumbuh 5,9%."
        },
        {
          "h": "Data Bandara Ngurah Rai"
        },
        {
          "ul": [
            "Oktober 2026: sekitar 2,1 juta pergerakan penumpang (1,3 juta internasional, 756.000 domestik), naik 2,5% dari September; pergerakan pesawat 12.900, naik 8,5%.",
            "Januari–Oktober 2026: 19,7 juta penumpang, termasuk 12,7 juta penumpang internasional.",
            "Rute internasional terpadat Januari–Oktober: Singapura 2,2 juta penumpang (18%), Kuala Lumpur 1,2 juta, Perth 1 juta, Melbourne 928.000, Sydney 734.000.",
            "Rute baru: Starlux Taipei–Bali (mulai 1 Oktober) dan TransNusa Bali–Melbourne (mulai 19 Oktober)."
          ]
        },
        {
          "h": "Artinya bagi buyer dan investor"
        },
        {
          "p": "Data ini menunjukkan permintaan wisata ke Bali tetap kuat menjelang musim Natal dan Tahun Baru, dan pemerintah juga menyiapkan diskon tiket transportasi senilai Rp883 miliar untuk periode itu. Bagi pemilik villa sewa harian, terutama yang izinnya lengkap, ini sinyal positif untuk okupansi akhir tahun. Bagi calon investor, pertumbuhan sektor akomodasi di atas pertumbuhan ekonomi Bali secara umum menegaskan bahwa properti wisata masih menjadi motor utama, tetapi pilih lokasi dan legalitas dengan cermat karena pasokan juga terus bertambah."
        },
        {
          "note": "Ringkasan data resmi dari media. Bukan nasihat investasi."
        }
      ]
    },
    "en": {
      "tag": "Market Data",
      "title": "Bali's economy grows 5.85% in Q3 2026, Ngurah Rai Airport handles 19.7 million passengers through October",
      "summary": "Bank Indonesia's Bali office says the provincial economy grew 5.85% in Q3 2026, with accommodation and food & beverage up 6.23%. Ngurah Rai Airport handled 2.1 million passengers in October, up 2.5% from September.",
      "body": [
        {
          "p": "According to Achris Sarwani, head of Bank Indonesia's Bali office (ANTARA, 9 November 2026), Bali's economy grew 5.85% in Q3 2026, up from 5.78% in the previous quarter. The accommodation and food & beverage sector grew 6.23% on higher tourist visits. Spending on construction projects funded by the state and regional budgets reached IDR 344 billion, almost double the IDR 186 billion in the comparison period. BI expects growth to stay high in Q4 and projects Bali's 2026 growth at 5.9%."
        },
        {
          "h": "Ngurah Rai Airport data"
        },
        {
          "ul": [
            "October 2026: about 2.1 million passenger movements (1.3 million international, 756,000 domestic), up 2.5% from September; 12,900 aircraft movements, up 8.5%.",
            "January–October 2026: 19.7 million passengers, including 12.7 million international passengers.",
            "Busiest international routes January–October: Singapore 2.2 million passengers (18%), Kuala Lumpur 1.2 million, Perth 1 million, Melbourne 928,000, Sydney 734,000.",
            "New routes: Starlux Taipei–Bali (from 1 October) and TransNusa Bali–Melbourne (from 19 October)."
          ]
        },
        {
          "h": "What it means for buyers and investors"
        },
        {
          "p": "The data show tourist demand for Bali remains strong ahead of the Christmas and New Year season, and the government has also set aside IDR 883 billion in transport fare discounts for that period. For owners of daily-rental villas, especially those with complete permits, this is a positive signal for year-end occupancy. For prospective investors, accommodation growing faster than Bali's overall economy confirms that tourism property remains the main engine, but choose location and legal status carefully because supply keeps rising too."
        },
        {
          "note": "Summary of official data reported in the media. Not investment advice."
        }
      ]
    },
    "ru": {
      "tag": "Данные рынка",
      "title": "Экономика Бали выросла на 5,85% в III квартале 2026 года, аэропорт Нгурах-Рай обслужил 19,7 млн пассажиров за январь–октябрь",
      "summary": "По данным представительства Банка Индонезии на Бали, экономика провинции в III квартале 2026 года выросла на 5,85%, сектор размещения и общепита — на 6,23%. В октябре аэропорт Нгурах-Рай обслужил 2,1 млн пассажиров, на 2,5% больше, чем в сентябре.",
      "body": [
        {
          "p": "Как сообщил глава представительства Банка Индонезии на Бали Ахрис Сарвани (ANTARA, 9 ноября 2026 года), экономика Бали в III квартале 2026 года выросла на 5,85% после 5,78% кварталом ранее. Сектор размещения и общепита вырос на 6,23% благодаря росту турпотока. Расходы на строительные проекты из государственного и регионального бюджетов составили 344 млрд рупий — почти вдвое больше, чем 186 млрд рупий в сравниваемом периоде. Банк ожидает, что рост останется высоким и в IV квартале, и прогнозирует рост экономики Бали за 2026 год на уровне 5,9%."
        },
        {
          "h": "Данные аэропорта Нгурах-Рай"
        },
        {
          "ul": [
            "Октябрь 2026 года: около 2,1 млн пассажиров (1,3 млн международных, 756 000 внутренних), +2,5% к сентябрю; 12 900 самолётовылетов и посадок, +8,5%.",
            "Январь–октябрь 2026 года: 19,7 млн пассажиров, в том числе 12,7 млн международных.",
            "Самые загруженные международные направления за январь–октябрь: Сингапур — 2,2 млн пассажиров (18%), Куала-Лумпур — 1,2 млн, Перт — 1 млн, Мельбурн — 928 000, Сидней — 734 000.",
            "Новые рейсы: Starlux Тайбэй–Бали (с 1 октября) и TransNusa Бали–Мельбурн (с 19 октября)."
          ]
        },
        {
          "h": "Что это значит для покупателей и инвесторов"
        },
        {
          "p": "Данные показывают, что туристический спрос на Бали остаётся высоким перед рождественским и новогодним сезоном; правительство также выделило 883 млрд рупий на скидки на транспорт в этот период. Для владельцев вилл посуточной аренды, особенно с полным пакетом разрешений, это позитивный сигнал для загрузки в конце года. Для потенциальных инвесторов то, что сектор размещения растёт быстрее экономики Бали в целом, подтверждает: туристическая недвижимость остаётся главным драйвером, но локацию и юридический статус нужно выбирать внимательно, так как предложение тоже растёт."
        },
        {
          "note": "Обзор официальных данных по сообщениям СМИ. Не является инвестиционной рекомендацией."
        }
      ]
    }
  },
  {
    "slug": "izin-akomodasi-zona-rawan-sempadan-pantai-2026",
    "date": "2026-11-16",
    "ig": {
      "stat": "Sempadan",
      "statL": "pantai & lereng rawan longsor jadi sorotan",
      "h": "Izin bangunan di lereng & tepi pantai makin disorot",
      "pts": [
        "Bupati Badung evaluasi akomodasi wisata di daerah rawan bencana",
        "DPRD Bali sidak Lovina: dermaga beton diduga langgar sempadan",
        "Sanksi: henti kegiatan, cabut izin, hingga tutup sementara"
      ],
      "arti": "Beli lahan di tebing, lereng, atau tepi pantai? Cek KKPR, garis sempadan, dan risiko longsor sebelum DP."
    },
    "sources": [
      {
        "t": "ANTARA News Bali – Pemkab Badung evaluasi keamanan akomodasi wisata antisipasi longsor (2 Nov 2026)",
        "u": "https://bali.antaranews.com/berita/417683/pemkab-badung-evaluasi-keamanan-akomodasi-wisata-antisipasi-longsor"
      },
      {
        "t": "Bali Post – Sidak ke Buleleng, Supartha soroti sejumlah bangunan di sepanjang Pantai Lovina (13 Nov 2026)",
        "u": "https://www.balipost.com/news/2026/11/13/596869/Sidak-ke-Buleleng,Supartha-Soroti...html"
      }
    ],
    "id": {
      "tag": "Regulasi",
      "title": "Usai longsor di Pelaga dan sidak Pantai Lovina, izin bangunan di lereng dan tepi pantai makin disorot",
      "summary": "Longsor yang menimpa unit glamping di Pelaga, Badung, membuat Bupati Badung mengevaluasi keamanan akomodasi wisata di daerah rawan bencana. Pada 13 November 2026, Komisi I DPRD Bali menyidak bangunan di Pantai Lovina yang diduga melanggar sempadan pantai.",
      "body": [
        {
          "p": "Longsor di Pelaga Eco Park, Desa Pelaga, Badung, pada awal November 2026 menimbun satu unit tenda glamping. Bupati Badung I Wayan Adi Arnawa menyatakan Pemkab Badung akan mengevaluasi keamanan akomodasi wisata dan lingkungannya, terutama di daerah rawan bencana. Menurutnya, izin sudah diterbitkan dan diproses, tetapi kondisi lapangan tetap perlu ditinjau. Badung utara memang sedang dikembangkan untuk wisata alam dan agrowisata."
        },
        {
          "h": "Sidak di Lovina"
        },
        {
          "ul": [
            "Pada 13 November 2026, Komisi I DPRD Bali, termasuk I Made Supartha (mantan Ketua Pansus TRAP), menyidak dua properti di Lovina, Buleleng: rumah pribadi yang diduga melewati batas lahan ke arah laut, dan Villa Baba Sunset dengan dermaga beton permanen yang diduga melanggar sempadan pantai.",
            "Supartha menyebut banyak bangunan di pesisir Lovina belum berizin dan meminta Dinas PUPR, instansi pemberi PKKPR, dan Satpol PP lebih aktif turun ke lapangan.",
            "Sanksi dalam perda mencakup penghentian kegiatan, evaluasi kegiatan, pencabutan izin, dan penutupan sementara.",
            "Ia juga menyoroti pembangunan di daerah rawan bencana, dugaan bangunan di sawah Jatiluwih, serta pembelian lahan oleh investor di Munggu dan Pererenan."
          ]
        },
        {
          "h": "Artinya bagi buyer dan pemilik lahan"
        },
        {
          "p": "Pengawasan terhadap bangunan di lereng, tebing, dan tepi pantai makin ketat, termasuk terhadap proyek yang izinnya sudah terbit. Ini relevan untuk kawasan seperti tebing Uluwatu, Ungasan, dan Pecatu. Sebelum membeli lahan atau villa, cek kesesuaian tata ruang (KKPR), garis sempadan pantai atau jurang, kajian kestabilan tanah, serta PBG dan SLF. Bali Are Property menyarankan memasukkan pemeriksaan ini sebelum membayar uang muka."
        },
        {
          "note": "Informasi umum, bukan nasihat hukum. Konsultasikan dengan notaris/PPAT atau konsultan perizinan."
        }
      ]
    },
    "en": {
      "tag": "Regulation",
      "title": "After the Pelaga landslide and a Lovina beach inspection, permits on slopes and beachfronts face more scrutiny",
      "summary": "A landslide that buried a glamping unit in Pelaga, Badung, led Badung's regent to review the safety of tourist accommodation in disaster-prone areas. On 13 November 2026, Commission I of the Bali DPRD inspected buildings on Lovina Beach suspected of breaching the coastal setback.",
      "body": [
        {
          "p": "A landslide at Pelaga Eco Park, Pelaga Village, Badung, in early November 2026 buried a glamping tent. Badung Regent I Wayan Adi Arnawa said the regency will evaluate the safety of tourist accommodation and its surroundings, especially in disaster-prone areas. He said permits had been issued and processed, but field conditions still need to be reviewed. North Badung is being developed for nature tourism and agrotourism."
        },
        {
          "h": "Inspection in Lovina"
        },
        {
          "ul": [
            "On 13 November 2026, Commission I of the Bali DPRD, including I Made Supartha (former chair of the TRAP special committee), inspected two properties in Lovina, Buleleng: a private house suspected of extending beyond its plot toward the sea, and Villa Baba Sunset, whose permanent concrete pier may breach the coastal setback.",
            "Supartha said many buildings along the Lovina coast lack permits and asked the public works office, the agency issuing PKKPR spatial approvals, and Satpol PP to carry out more active field checks.",
            "Sanctions under regional regulations include halting activities, evaluating activities, revoking permits and temporary closure.",
            "He also highlighted construction in disaster-prone areas, suspected building on Jatiluwih rice fields, and land purchases by investors in Munggu and Pererenan."
          ]
        },
        {
          "h": "What it means for buyers and landowners"
        },
        {
          "p": "Oversight of buildings on slopes, cliffs and beachfronts is tightening, including for projects whose permits have already been issued. This matters for areas such as the Uluwatu, Ungasan and Pecatu clifftops. Before buying land or a villa, check spatial compliance (KKPR), the coastal or ravine setback line, a soil-stability assessment, and the PBG and SLF. Bali Are Property recommends doing these checks before paying a deposit."
        },
        {
          "note": "General information, not legal advice. Consult a notary/PPAT or a licensing consultant."
        }
      ]
    },
    "ru": {
      "tag": "Регулирование",
      "title": "После оползня в Пелаге и проверки на пляже Ловина разрешения на склонах и у моря под пристальным вниманием",
      "summary": "Оползень, засыпавший глэмпинг-палатку в Пелаге (Бадунг), заставил главу Бадунга проверить безопасность туристического жилья в опасных зонах. 13 ноября 2026 года Комиссия I парламента Бали проверила постройки на пляже Ловина, предположительно нарушающие прибрежную охранную зону.",
      "body": [
        {
          "p": "В начале ноября 2026 года оползень в Pelaga Eco Park (деревня Пелага, Бадунг) засыпал глэмпинг-палатку. Глава округа Бадунг И Ваян Ади Арнава заявил, что власти проверят безопасность туристического жилья и его окружения, особенно в зонах риска стихийных бедствий. По его словам, разрешения были выданы и оформлены, но условия на месте всё равно нужно проверить. Север Бадунга развивается как зона природного и агротуризма."
        },
        {
          "h": "Проверка в Ловине"
        },
        {
          "ul": [
            "13 ноября 2026 года Комиссия I парламента Бали, в том числе И Маде Супартха (бывший председатель специального комитета TRAP), проверила два объекта в Ловине (Булеленг): частный дом, предположительно выходящий за границы участка в сторону моря, и Villa Baba Sunset с постоянным бетонным причалом, который может нарушать прибрежную охранную зону.",
            "Супартха отметил, что многие постройки на побережье Ловины не имеют разрешений, и призвал управление общественных работ, ведомство, выдающее согласования PKKPR, и Satpol PP активнее выезжать на места.",
            "Санкции по региональным нормам: приостановка деятельности, её проверка, отзыв разрешения и временное закрытие.",
            "Он также указал на строительство в опасных зонах, возможную застройку рисовых террас Джатилувих и покупку земли инвесторами в Мунггу и Перерене."
          ]
        },
        {
          "h": "Что это значит для покупателей и владельцев земли"
        },
        {
          "p": "Контроль за постройками на склонах, обрывах и у моря усиливается, в том числе за проектами с уже выданными разрешениями. Это важно для таких районов, как скалы Улувату, Унгасан и Печату. Перед покупкой земли или виллы проверьте соответствие зонированию (KKPR), линию отступа от берега или обрыва, оценку устойчивости грунта, а также PBG и SLF. Bali Are Property рекомендует проводить эти проверки до внесения задатка."
        },
        {
          "note": "Общая информация, не юридическая консультация. Обратитесь к нотариусу/PPAT или консультанту по разрешениям."
        }
      ]
    }
  },
  {
    "slug": "icon-21-denpasar-level-21-mall",
    "date": "2026-11-16",
    "ig": {
      "stat": "Rp100 M+",
      "statL": "investasi transformasi Level 21 Mall jadi ICON 21",
      "h": "Level 21 Mall Denpasar berganti jadi ICON 21",
      "pts": [
        "Luas sewa bersih (NLA) naik sekitar 20%, okupansi tenant 100%",
        "Digarap tim Retail First Indonesia, pengembang ICON Bali Sanur",
        "Peluncuran resmi dijadwalkan 27 Februari 2027"
      ],
      "arti": "Investasi ritel baru di pusat Denpasar menambah daya tarik hunian dan ruko di sekitarnya."
    },
    "sources": [
      {
        "t": "ANTARA News Bali – Level 21 Mall bertransformasi menjadi ICON 21 Denpasar (11 Nov 2026)",
        "u": "https://bali.antaranews.com/berita/418647/level-21-mall-bertransformasi-menjadi-icon-21-denpasar"
      }
    ],
    "id": {
      "tag": "Komersial",
      "title": "Level 21 Mall Denpasar bertransformasi jadi ICON 21 dengan investasi lebih dari Rp100 miliar",
      "summary": "Setelah sepuluh tahun beroperasi, Level 21 Mall di pusat Denpasar berganti nama menjadi ICON 21 Denpasar. Investasi transformasinya lebih dari Rp100 miliar, luas sewa bersih naik sekitar 20%, dan peluncuran resmi dijadwalkan 27 Februari 2027.",
      "body": [
        {
          "p": "Level 21 Mall di pusat Denpasar bertransformasi menjadi ICON 21 Denpasar, dilaporkan ANTARA pada 11 November 2026. Transformasi ini bagian dari strategi Retail First Indonesia (RFI), yang sebelumnya mengembangkan ICON Bali di Sanur. Presiden Direktur ICON 21 Denpasar, Heru Nasution, memimpin proyek dengan nilai investasi lebih dari Rp100 miliar."
        },
        {
          "h": "Fakta proyek"
        },
        {
          "ul": [
            "Luas sewa bersih (Net Leasable Area) naik sekitar 20%; okupansi tenant disebut sudah 100%.",
            "Kapasitas parkir 840 kendaraan; kunjungan diproyeksikan naik 33%.",
            "Desain baru oleh McKingley & Team Architect (perancang ICON Bali Sanur): fasad dengan elemen air, LED Tunnel, lantai marmer, dan lantai dua dengan plafon setinggi 7 meter.",
            "Pengelola memetakan lebih dari 676.383 penduduk di area tangkapan, sekitar 400.000 wisatawan asing dan 550.000 wisatawan domestik, serta 39 kantor pemerintahan.",
            "Peluncuran resmi (Unveiling) dijadwalkan 27 Februari 2027."
          ]
        },
        {
          "h": "Artinya bagi buyer dan investor"
        },
        {
          "p": "Investasi ritel lebih dari Rp100 miliar di pusat Denpasar, setelah ICON Bali di Sanur, menunjukkan pengembang ritel masih yakin pada daya beli warga dan wisatawan di Denpasar. Bagi pemilik ruko, rumah sewa, dan kos di sekitar pusat kota, mal yang diperbarui biasanya menambah arus pengunjung dan daya tarik lingkungan. Bagi pembeli rumah tinggal di Denpasar, akses ke pusat belanja modern menjadi nilai tambah. Bali Are Property tetap menyarankan menilai harga berdasarkan data transaksi sekitar, bukan hanya rencana proyek."
        },
        {
          "note": "Ringkasan pemberitaan media. Bukan nasihat investasi."
        }
      ]
    },
    "en": {
      "tag": "Commercial",
      "title": "Denpasar's Level 21 Mall transforms into ICON 21 with an investment of over IDR 100 billion",
      "summary": "After ten years in operation, Level 21 Mall in central Denpasar is being renamed ICON 21 Denpasar. The transformation costs over IDR 100 billion, net leasable area rises by about 20%, and the official launch is scheduled for 27 February 2027.",
      "body": [
        {
          "p": "Level 21 Mall in central Denpasar is transforming into ICON 21 Denpasar, ANTARA reported on 11 November 2026. The transformation is part of the strategy of Retail First Indonesia (RFI), which previously developed ICON Bali in Sanur. ICON 21 Denpasar President Director Heru Nasution leads the project, with an investment of more than IDR 100 billion."
        },
        {
          "h": "Project facts"
        },
        {
          "ul": [
            "Net leasable area increases by about 20%; tenant occupancy is said to have reached 100%.",
            "Parking for 840 vehicles; visitor traffic is projected to grow 33%.",
            "New design by McKingley & Team Architect (designer of ICON Bali Sanur): a facade with water elements, an LED Tunnel, marble flooring and a second floor with a 7-metre ceiling.",
            "Management cites more than 676,383 residents in the catchment area, about 400,000 foreign and 550,000 domestic tourists, and 39 government offices.",
            "The official Unveiling is scheduled for 27 February 2027."
          ]
        },
        {
          "h": "What it means for buyers and investors"
        },
        {
          "p": "A retail investment of over IDR 100 billion in central Denpasar, following ICON Bali in Sanur, shows retail developers remain confident in the spending power of Denpasar residents and visitors. For owners of shophouses, rental houses and boarding rooms near the city centre, a refreshed mall usually brings more foot traffic and neighbourhood appeal. For home buyers in Denpasar, access to a modern shopping centre is an added benefit. Bali Are Property still recommends valuing property on nearby transaction data, not just on project plans."
        },
        {
          "note": "Summary of media reports. Not investment advice."
        }
      ]
    },
    "ru": {
      "tag": "Коммерческая",
      "title": "Level 21 Mall в Денпасаре превращается в ICON 21: инвестиции более 100 млрд рупий",
      "summary": "После десяти лет работы Level 21 Mall в центре Денпасара получает новое имя — ICON 21 Denpasar. Инвестиции в преобразование превышают 100 млрд рупий, арендопригодная площадь вырастет примерно на 20%, официальное открытие запланировано на 27 февраля 2027 года.",
      "body": [
        {
          "p": "Level 21 Mall в центре Денпасара преобразуется в ICON 21 Denpasar, сообщило агентство ANTARA 11 ноября 2026 года. Преобразование — часть стратегии Retail First Indonesia (RFI), ранее построившей ICON Bali в Сануре. Проект возглавляет президент-директор ICON 21 Denpasar Херу Насутион; объём инвестиций — более 100 млрд рупий."
        },
        {
          "h": "Факты о проекте"
        },
        {
          "ul": [
            "Арендопригодная площадь (NLA) увеличится примерно на 20%; заполняемость арендаторами, по данным управляющих, уже 100%.",
            "Парковка на 840 машин; посещаемость, по прогнозу, вырастет на 33%.",
            "Новый дизайн от McKingley & Team Architect (автора ICON Bali Sanur): фасад с водными элементами, LED-туннель, мраморные полы и второй этаж с потолками высотой 7 метров.",
            "Управляющие называют зону охвата: более 676 383 жителей, около 400 000 иностранных и 550 000 внутренних туристов, 39 государственных учреждений.",
            "Официальное открытие (Unveiling) запланировано на 27 февраля 2027 года."
          ]
        },
        {
          "h": "Что это значит для покупателей и инвесторов"
        },
        {
          "p": "Инвестиции в ритейл более 100 млрд рупий в центре Денпасара вслед за ICON Bali в Сануре показывают, что девелоперы торговой недвижимости по-прежнему уверены в покупательской способности жителей и гостей города. Для владельцев торговых помещений (ruko), сдаваемых домов и комнат рядом с центром обновлённый молл обычно означает больший поток людей и привлекательность района. Для покупателей жилья в Денпасаре доступ к современному торговому центру — дополнительное преимущество. Bali Are Property рекомендует оценивать объекты по данным о сделках поблизости, а не только по планам проектов."
        },
        {
          "note": "Обзор публикаций СМИ. Не является инвестиционной рекомендацией."
        }
      ]
    }
  },
  {
    "slug": "harga-properti-residensial-triwulan-3-2026-bi",
    "date": "2026-11-16",
    "ig": {
      "stat": "0,58%",
      "statL": "kenaikan harga rumah primer (yoy) triwulan III 2026",
      "h": "Survei BI: harga rumah naik tipis, penjualan turun",
      "pts": [
        "Penjualan rumah primer turun 8,43% yoy, lebih dalam dari triwulan II",
        "KPR dipakai pada 70,68% pembelian rumah primer",
        "73,94% pembiayaan proyek berasal dari dana internal pengembang"
      ],
      "arti": "Pasar sedang tenang: pembeli punya ruang negosiasi lebih besar, terutama pada stok rumah baru."
    },
    "sources": [
      {
        "t": "Bank Indonesia – Survei Harga Properti Residensial Triwulan III 2026: Harga properti residensial tumbuh terbatas (6 Nov 2026)",
        "u": "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2824426.aspx"
      },
      {
        "t": "Bank Indonesia – Laporan Survei Harga Properti Residensial Triwulan III 2026 (PDF, Nov 2026)",
        "u": "https://www.bi.go.id/id/publikasi/laporan/Documents/SHPR_Tw_III_2026.pdf"
      },
      {
        "t": "Industry.co.id – Harga properti residensial kuartal III 2026 tumbuh 0,58%, penjualan rumah masih lesu (10 Nov 2026)",
        "u": "https://www.industry.co.id/read/158965/harga-properti-residensial-kuartal-iii-2026-tumbuh-058-penjualan-rumah-masih-lesu"
      }
    ],
    "id": {
      "tag": "Data Pasar",
      "title": "Survei BI triwulan III 2026: harga rumah baru naik 0,58%, penjualan turun 8,43%",
      "summary": "Bank Indonesia mencatat Indeks Harga Properti Residensial di pasar primer naik 0,58% (yoy) pada triwulan III 2026, melambat dari 0,69%. Penjualan rumah primer turun 8,43% dan KPR tetap menjadi skema pembelian utama.",
      "body": [
        {
          "p": "Bank Indonesia merilis Survei Harga Properti Residensial (SHPR) triwulan III 2026 pada 6 November 2026. Survei ini memantau rumah baru (pasar primer) di sejumlah kota besar, termasuk Denpasar. Hasilnya, Indeks Harga Properti Residensial naik 0,58% secara tahunan (yoy), sedikit melambat dari 0,69% pada triwulan II 2026."
        },
        {
          "h": "Angka utama"
        },
        {
          "ul": [
            "Penjualan rumah di pasar primer turun 8,43% (yoy), lebih dalam dibanding kontraksi 2,36% pada triwulan II 2026; penurunan terjadi di semua tipe rumah.",
            "Kredit Pemilikan Rumah (KPR) dipakai pada 70,68% total pembelian rumah primer.",
            "Dari sisi pengembang, 73,94% kebutuhan pembiayaan proyek berasal dari dana internal."
          ]
        },
        {
          "h": "Artinya bagi buyer dan investor"
        },
        {
          "p": "Harga rumah baru secara nasional hampir datar, sementara penjualan melemah. Kondisi seperti ini biasanya memberi pembeli ruang negosiasi lebih besar, terutama untuk stok rumah yang sudah jadi, dan pengembang cenderung menawarkan promo atau cicilan bertahap. Pasar Bali punya karakter sendiri karena banyak pembeli villa dan lahan membayar tunai dan dipengaruhi pariwisata, tetapi untuk rumah tinggal di Denpasar dan sekitarnya, tren nasional ini tetap relevan. Bali Are Property menyarankan membandingkan beberapa penawaran dan menghitung total biaya beli (pajak, notaris, BPHTB) sebelum memutuskan."
        },
        {
          "note": "Ringkasan data Bank Indonesia. Bukan nasihat investasi."
        }
      ]
    },
    "en": {
      "tag": "Market Data",
      "title": "BI survey for Q3 2026: new-home prices up 0.58%, sales down 8.43%",
      "summary": "Bank Indonesia reports its Residential Property Price Index for the primary market rose 0.58% (yoy) in Q3 2026, slowing from 0.69%. Primary-market home sales fell 8.43%, and mortgages remain the main way to buy.",
      "body": [
        {
          "p": "Bank Indonesia released its Residential Property Price Survey (SHPR) for Q3 2026 on 6 November 2026. The survey tracks new homes (the primary market) in a number of major cities, including Denpasar. The Residential Property Price Index rose 0.58% year-on-year, slightly slower than 0.69% in Q2 2026."
        },
        {
          "h": "Key figures"
        },
        {
          "ul": [
            "Primary-market home sales fell 8.43% (yoy), deeper than the 2.36% contraction in Q2 2026; sales fell across all house types.",
            "Mortgages (KPR) were used in 70.68% of all primary-market purchases.",
            "On the developer side, 73.94% of project financing needs came from internal funds."
          ]
        },
        {
          "h": "What it means for buyers and investors"
        },
        {
          "p": "Nationally, new-home prices are almost flat while sales are weakening. Conditions like these usually give buyers more room to negotiate, especially on completed stock, and developers tend to offer promotions or staged payments. Bali's market has its own character because many villa and land buyers pay cash and demand is driven by tourism, but for homes in and around Denpasar this national trend is still relevant. Bali Are Property recommends comparing several offers and calculating the total cost of buying (taxes, notary, BPHTB) before deciding."
        },
        {
          "note": "Summary of Bank Indonesia data. Not investment advice."
        }
      ]
    },
    "ru": {
      "tag": "Данные рынка",
      "title": "Опрос Банка Индонезии за III квартал 2026 года: цены на новое жильё +0,58%, продажи −8,43%",
      "summary": "По данным Банка Индонезии, индекс цен на жилую недвижимость на первичном рынке в III квартале 2026 года вырос на 0,58% (г/г) после 0,69%. Продажи на первичном рынке снизились на 8,43%, ипотека остаётся основным способом покупки.",
      "body": [
        {
          "p": "Банк Индонезии 6 ноября 2026 года опубликовал Обзор цен на жилую недвижимость (SHPR) за III квартал 2026 года. Обзор отслеживает новое жильё (первичный рынок) в ряде крупных городов, включая Денпасар. Индекс цен на жилую недвижимость вырос на 0,58% в годовом выражении — чуть медленнее, чем 0,69% во II квартале 2026 года."
        },
        {
          "h": "Ключевые цифры"
        },
        {
          "ul": [
            "Продажи на первичном рынке снизились на 8,43% (г/г) — сильнее, чем на 2,36% во II квартале 2026 года; снижение затронуло все типы домов.",
            "Ипотека (KPR) использовалась в 70,68% всех покупок на первичном рынке.",
            "У девелоперов 73,94% потребности в финансировании проектов покрывалось собственными средствами."
          ]
        },
        {
          "h": "Что это значит для покупателей и инвесторов"
        },
        {
          "p": "В масштабах страны цены на новое жильё почти не меняются, а продажи слабеют. В таких условиях у покупателей обычно больше пространства для торга, особенно по готовым объектам, а девелоперы чаще предлагают акции или рассрочку. У рынка Бали свой характер: многие покупатели вилл и земли платят наличными, а спрос определяется туризмом, но для жилья в Денпасаре и окрестностях общенациональная тенденция остаётся актуальной. Bali Are Property рекомендует сравнить несколько предложений и рассчитать полную стоимость покупки (налоги, нотариус, BPHTB) перед решением."
        },
        {
          "note": "Обзор данных Банка Индонезии. Не является инвестиционной рекомендацией."
        }
      ]
    }
  },
  {
    "slug": "air-bersih-badung-selatan-rp150-miliar",
    "date": "2026-11-09",
    "ig": {
      "stat": "Rp150 M",
      "statL": "tambahan modal PDAM Badung 2027–2029",
      "h": "Krisis air Badung Selatan, Rp150 miliar disiapkan",
      "pts": [
        "Pasokan 1.083 liter/detik, kebutuhan 2.198 liter/detik",
        "Reservoir 2.000 m³ di Uluwatu–Pecatu senilai Rp27,3 miliar",
        "Pipa Tukad Mati: tambahan hingga 300 liter/detik"
      ],
      "arti": "Membeli di Bukit? Cek sumber air (PDAM, sumur berizin, tangki) sebelum transaksi."
    },
    "sources": [
      {
        "t": "Bali Tribune – PDAM Badung bidik tambahan pasokan air 300 liter per detik (26 Okt 2026)",
        "u": "https://balitribune.co.id/content/pdam-badung-bidik-tambahan-pasokan-air-300-liter-detik"
      },
      {
        "t": "LenteraEsai – DPRD Badung setujui suntikan modal Rp150 miliar untuk Perumda Air Minum Tirta Mangutama (23 Okt 2026)",
        "u": "https://lenteraesai.id/2026/10/23/dprd-badung-setujui-suntikan-modal-rp150-miliar-untuk-perumda-air-minum-tirta-mangutama/"
      },
      {
        "t": "Jarrak Pos Bali – PDI Perjuangan Badung setujui RAPBD 2027, krisis air Pecatu jadi sorotan (5 Nov 2026)",
        "u": "https://jarrakposbali.com/pdi-perjuangan-badung-setujui-rapbd-2027-krisis-air-pecatu-jadi-sorotan/"
      }
    ],
    "id": {
      "tag": "Infrastruktur",
      "title": "Krisis air Badung Selatan: Rp150 miliar disiapkan, termasuk reservoir di Uluwatu–Pecatu",
      "summary": "DPRD Badung menyetujui tambahan modal Rp150 miliar untuk PDAM Badung pada 2027–2029. Ada delapan proyek, dari pipa air baku Tukad Mati hingga reservoir 2.000 m³ di Uluwatu–Pecatu.",
      "body": [
        {
          "p": "Rapat paripurna DPRD Badung pada 23 Oktober 2026 menyetujui ranperda penyertaan modal tambahan Rp150 miliar untuk Perumda Air Minum Tirta Mangutama (PDAM Badung). Dana disalurkan bertahap pada 2027, 2028, dan 2029, dengan alokasi Rp37 miliar untuk 2027. Bila terealisasi penuh, total modal daerah di PDAM Badung menjadi sekitar Rp484 miliar."
        },
        {
          "p": "Menurut Direktur PDAM Badung I Wayan Suyasa, kapasitas pasokan saat ini 1.082,83 liter per detik, sedangkan kebutuhan mencapai 2.198,25 liter per detik, sehingga kurang sekitar 1.115 liter per detik. Dalam rapat paripurna 5 November 2026, Fraksi PDI Perjuangan DPRD Badung menyoroti krisis air bersih di Ungasan, Pecatu, dan sekitarnya."
        },
        {
          "h": "Proyek utama yang direncanakan"
        },
        {
          "ul": [
            "Pipa air baku Tukad Mati–IPA Estuary (Rp37,02 miliar): tambahan hingga 300 liter per detik, terutama untuk Badung Selatan.",
            "Reservoir Uluwatu–Pecatu 2.000 m³ dengan pipa 3.180 m (Rp27,30 miliar).",
            "Reservoir Sawangan dan Nuansa Bukit, masing-masing 1.000 m³ (Rp10,81 miliar per proyek).",
            "Penggantian pipa di Bypass Ngurah Rai Nusa Dua (Rp36,57 miliar) untuk mengurangi kebocoran."
          ]
        },
        {
          "p": "Target keseluruhan: kebocoran berkurang lebih dari 40 liter per detik dan lebih dari 15.000 sambungan pelanggan baru."
        },
        {
          "h": "Artinya bagi buyer dan investor"
        },
        {
          "p": "Air masih menjadi titik lemah kawasan Bukit. Sebelum membeli tanah atau villa di Ungasan, Pecatu, Kutuh, atau Uluwatu, cek apakah ada sambungan PDAM, sumur bor berizin, atau tangki penampung, dan hitung biaya air truk saat kemarau. Proyek ini bisa memperbaiki pasokan secara bertahap, tetapi baru berjalan mulai 2027 dan masih harus melewati proses anggaran. Properti dengan sumber air yang andal tetap punya nilai lebih."
        },
        {
          "note": "Ringkasan berita. Rencana dan anggaran proyek masih dapat berubah. Bukan nasihat investasi."
        }
      ]
    },
    "en": {
      "tag": "Infrastructure",
      "title": "South Badung water crisis: IDR 150 billion set aside, including a reservoir in Uluwatu–Pecatu",
      "summary": "The Badung council approved an extra IDR 150 billion in capital for the Badung water utility over 2027–2029. Eight projects are planned, from a Tukad Mati raw-water pipeline to a 2,000 m³ reservoir in Uluwatu–Pecatu.",
      "body": [
        {
          "p": "At a plenary session on 23 October 2026, the Badung Regional Council (DPRD) approved a draft regulation for an additional IDR 150 billion capital injection into Perumda Air Minum Tirta Mangutama (the Badung water utility, PDAM Badung). The money will be paid in stages in 2027, 2028 and 2029, with IDR 37 billion allocated for 2027. If fully realised, the regency's total capital in the utility will reach about IDR 484 billion."
        },
        {
          "p": "According to PDAM Badung director I Wayan Suyasa, current supply capacity is 1,082.83 litres per second while demand reaches 2,198.25 litres per second, a shortfall of about 1,115 litres per second. At a plenary session on 5 November 2026, the PDI Perjuangan faction in the Badung council highlighted the clean-water crisis in Ungasan, Pecatu and surrounding areas."
        },
        {
          "h": "Main planned projects"
        },
        {
          "ul": [
            "Tukad Mati–IPA Estuary raw-water pipeline (IDR 37.02 billion): up to 300 litres per second of extra supply, mainly for South Badung.",
            "Uluwatu–Pecatu reservoir of 2,000 m³ with a 3,180 m pipeline (IDR 27.30 billion).",
            "Sawangan and Nuansa Bukit reservoirs of 1,000 m³ each (IDR 10.81 billion per project).",
            "Pipe replacement on the Ngurah Rai Bypass in Nusa Dua (IDR 36.57 billion) to reduce leaks."
          ]
        },
        {
          "p": "Overall targets: cut leakage by more than 40 litres per second and add more than 15,000 new customer connections."
        },
        {
          "h": "What it means for buyers and investors"
        },
        {
          "p": "Water is still the Bukit's weak point. Before buying land or a villa in Ungasan, Pecatu, Kutuh or Uluwatu, check whether there is a PDAM connection, a licensed bore well or a storage tank, and budget for trucked water in the dry season. These projects could improve supply step by step, but they only start in 2027 and still have to pass the budget process. Property with a reliable water source keeps an extra edge in value."
        },
        {
          "note": "News summary. Project plans and budgets may change. Not investment advice."
        }
      ]
    },
    "ru": {
      "tag": "Инфраструктура",
      "title": "Нехватка воды на юге Бадунга: выделяют 150 млрд рупий, включая резервуар в Улувату–Печату",
      "summary": "Совет округа Бадунг одобрил дополнительный капитал 150 млрд рупий для водоканала Бадунга на 2027–2029 годы. Запланировано восемь проектов — от водовода из Тукад-Мати до резервуара на 2000 м³ в Улувату–Печату.",
      "body": [
        {
          "p": "На пленарном заседании 23 октября 2026 года Совет округа Бадунг (DPRD) одобрил проект постановления о дополнительном взносе в капитал 150 млрд рупий для Perumda Air Minum Tirta Mangutama (водоканал Бадунга, PDAM Badung). Средства будут выделяться поэтапно в 2027, 2028 и 2029 годах, на 2027 год предусмотрено 37 млрд рупий. При полной реализации общий капитал округа в водоканале составит около 484 млрд рупий."
        },
        {
          "p": "По словам директора PDAM Badung И Ваяна Суясы, текущая мощность подачи — 1082,83 литра в секунду, а потребность — 2198,25 литра в секунду, то есть дефицит около 1115 литров в секунду. На пленарном заседании 5 ноября 2026 года фракция PDI Perjuangan в совете Бадунга обратила внимание на нехватку чистой воды в Унгасане, Печату и окрестностях."
        },
        {
          "h": "Основные запланированные проекты"
        },
        {
          "ul": [
            "Водовод сырой воды Тукад-Мати – IPA Estuary (37,02 млрд рупий): до 300 литров в секунду дополнительно, в основном для юга Бадунга.",
            "Резервуар Улувату–Печату на 2000 м³ с трубопроводом 3180 м (27,30 млрд рупий).",
            "Резервуары в Саванган и Нуанса-Букит по 1000 м³ (по 10,81 млрд рупий каждый).",
            "Замена труб на Байпасе Нгурах-Рай в Нуса-Дуа (36,57 млрд рупий) для сокращения утечек."
          ]
        },
        {
          "p": "Общие цели: сократить утечки более чем на 40 литров в секунду и подключить более 15 000 новых абонентов."
        },
        {
          "h": "Что это значит для покупателей и инвесторов"
        },
        {
          "p": "Вода по-прежнему слабое место полуострова Букит. Перед покупкой земли или виллы в Унгасане, Печату, Кутухе или Улувату проверьте, есть ли подключение к PDAM, скважина с разрешением или накопительный бак, и заложите расходы на привозную воду в сухой сезон. Эти проекты могут постепенно улучшить снабжение, но начнутся только в 2027 году и ещё должны пройти бюджетный процесс. Недвижимость с надёжным источником воды сохраняет преимущество в цене."
        },
        {
          "note": "Обзор новостей. Планы и бюджеты проектов могут измениться. Не является инвестиционной рекомендацией."
        }
      ]
    }
  },
  {
    "slug": "the-one-by-almal-nusa-dua-pbg",
    "date": "2026-11-09",
    "ig": {
      "stat": "154 unit",
      "statL": "hunian bermerek The One by Almal, Nusa Dua",
      "h": "Branded residences di Nusa Dua kantongi PBG",
      "pts": [
        "PBG dari Pemkab Badung terbit 14 Oktober 2026",
        "Apartemen, townhouse, villa; merek Registry Collection (Wyndham)",
        "Harga & jadwal selesai belum diumumkan pengembang"
      ],
      "arti": "Beli off-plan? Pastikan PBG sudah terbit, lalu cek status tanah, jadwal serah terima, dan skema sewa."
    },
    "sources": [
      {
        "t": "ANTARA News – Almal Real Estate Development secures building permit and announces next phase of The One by Almal Bali Nusa Dua (16 Okt 2026)",
        "u": "https://en.antaranews.com/amp/news/435845/almal-real-estate-development-secures-building-permit-and-announces-next-phase-of-the-one-by-almal-bali-nusa-dua"
      }
    ],
    "id": {
      "tag": "Proyek",
      "title": "The One by Almal di Nusa Dua kantongi PBG, 154 unit hunian bermerek masuk fase konstruksi berikutnya",
      "summary": "Pengembang asal Dubai, Almal, menerima Persetujuan Bangunan Gedung (PBG) dari Pemkab Badung pada 14 Oktober 2026 untuk proyek 154 unit di Nusa Dua di bawah merek Registry Collection Hotels dari Wyndham.",
      "body": [
        {
          "p": "Almal Real Estate Development, pengembang properti yang berkantor pusat di Dubai, mengumumkan bahwa proyek The One by Almal Bali Nusa Dua, a Registry Collection Hotel, telah memperoleh Persetujuan Bangunan Gedung (PBG) resmi. PBG bernomor SK-PBG-510305-14102026-001 diterbitkan Pemkab Badung pada 14 Oktober 2026 melalui entitas Indonesia proyek ini, PT Magical Bali Villas. Siaran pers dimuat ANTARA pada 16 Oktober 2026."
        },
        {
          "h": "Fakta proyek"
        },
        {
          "ul": [
            "154 unit hunian berupa apartemen, townhouse, dan villa pribadi, dilengkapi fasilitas kuliner, rekreasi, dan resort.",
            "Memakai merek Registry Collection Hotels dari Wyndham Hotels & Resorts, dengan akses program Wyndham Rewards.",
            "Menurut pengembang, PBG ini membuka jalan bagi fase konstruksi berikutnya.",
            "Harga, jadwal selesai, dan nilai investasi tidak diungkapkan."
          ]
        },
        {
          "p": "Siaran pers mengutip pendiri Almal, Dmytro Starovoitov, dan Matt Holmes, Vice President of Development Asia Tenggara & Pacific Rim di Wyndham. Proyek ini juga meraih penghargaan di International Property Awards Asia Pacific 2026–2027."
        },
        {
          "h": "Artinya bagi buyer dan investor"
        },
        {
          "p": "Hunian bermerek di Nusa Dua terus bertambah. Bagi pembeli unit off-plan, PBG yang sudah terbit adalah tanda penting bahwa proyek dibangun sesuai izin, hal yang sering terlewat oleh pembeli. Tetap cek status tanah (jenis hak dan masa sewa), jadwal serah terima, perjanjian pengelolaan dan bagi hasil sewa, serta Sertifikat Laik Fungsi (SLF) sebelum bangunan beroperasi. Bagi pemilik villa di sekitar Nusa Dua dan Bukit, proyek bermerek seperti ini menambah pesaing di pasar sewa premium."
        },
        {
          "note": "Ringkasan siaran pers pengembang. Bukan nasihat hukum atau investasi."
        }
      ]
    },
    "en": {
      "tag": "Projects",
      "title": "The One by Almal in Nusa Dua secures its PBG building approval, 154 branded homes move to the next construction phase",
      "summary": "Dubai-based developer Almal received a Building Approval (PBG) from Badung Regency on 14 October 2026 for a 154-unit project in Nusa Dua under Wyndham's Registry Collection Hotels brand.",
      "body": [
        {
          "p": "Almal Real Estate Development, a property developer headquartered in Dubai, announced that The One by Almal Bali Nusa Dua, a Registry Collection Hotel, has obtained its official Building Approval (Persetujuan Bangunan Gedung, PBG). PBG No. SK-PBG-510305-14102026-001 was issued by Badung Regency on 14 October 2026 through the project's Indonesian entity, PT Magical Bali Villas. The press release was published by ANTARA on 16 October 2026."
        },
        {
          "h": "Project facts"
        },
        {
          "ul": [
            "154 residential units: apartments, townhouses and private villas, with dining, leisure and resort facilities.",
            "Branded under Registry Collection Hotels by Wyndham Hotels & Resorts, with access to Wyndham Rewards.",
            "According to the developer, the permit clears the way for the next construction phase.",
            "Prices, completion date and investment value were not disclosed."
          ]
        },
        {
          "p": "The release quotes Almal founder Dmytro Starovoitov and Matt Holmes, Wyndham's Vice President of Development for Southeast Asia & Pacific Rim. The project was also recognised at the International Property Awards Asia Pacific 2026–2027."
        },
        {
          "h": "What it means for buyers and investors"
        },
        {
          "p": "Branded residences in Nusa Dua keep multiplying. For off-plan buyers, an issued PBG is an important sign that the project is being built with the right permit, something buyers often overlook. Still check the land status (type of title and lease term), the handover schedule, the management and rental-share agreement, and the Certificate of Fitness (SLF) before the building operates. For villa owners around Nusa Dua and the Bukit, branded projects like this add competition in the premium rental market."
        },
        {
          "note": "Summary of a developer press release. Not legal or investment advice."
        }
      ]
    },
    "ru": {
      "tag": "Проекты",
      "title": "The One by Almal в Нуса-Дуа получил разрешение PBG: 154 брендированных объекта переходят к следующему этапу строительства",
      "summary": "Девелопер из Дубая Almal 14 октября 2026 года получил от округа Бадунг разрешение на строительство (PBG) для проекта на 154 объекта в Нуса-Дуа под брендом Registry Collection Hotels от Wyndham.",
      "body": [
        {
          "p": "Almal Real Estate Development, девелопер со штаб-квартирой в Дубае, объявил, что проект The One by Almal Bali Nusa Dua, a Registry Collection Hotel, получил официальное разрешение на строительство (Persetujuan Bangunan Gedung, PBG). Разрешение № SK-PBG-510305-14102026-001 выдано администрацией округа Бадунг 14 октября 2026 года через индонезийскую компанию проекта PT Magical Bali Villas. Пресс-релиз опубликовало агентство ANTARA 16 октября 2026 года."
        },
        {
          "h": "Факты о проекте"
        },
        {
          "ul": [
            "154 жилых объекта: апартаменты, таунхаусы и частные виллы, с ресторанами, зонами отдыха и курортной инфраструктурой.",
            "Бренд Registry Collection Hotels от Wyndham Hotels & Resorts, с доступом к программе Wyndham Rewards.",
            "По словам девелопера, разрешение открывает путь к следующему этапу строительства.",
            "Цены, срок завершения и объём инвестиций не раскрыты."
          ]
        },
        {
          "p": "В релизе цитируются основатель Almal Дмитрий Старовойтов и Мэтт Холмс, вице-президент Wyndham по развитию в Юго-Восточной Азии и Тихоокеанском регионе. Проект также отмечен на International Property Awards Asia Pacific 2026–2027."
        },
        {
          "h": "Что это значит для покупателей и инвесторов"
        },
        {
          "p": "Брендированных резиденций в Нуса-Дуа становится всё больше. Для покупателей на этапе строительства выданное PBG — важный признак того, что объект строится по разрешению, а это покупатели часто упускают. Всё равно проверьте статус земли (вид права и срок аренды), график передачи, договор управления и распределения арендного дохода, а также сертификат пригодности (SLF) до начала эксплуатации. Для владельцев вилл вокруг Нуса-Дуа и Букита такие проекты означают больше конкуренции на рынке премиальной аренды."
        },
        {
          "note": "Обзор пресс-релиза девелопера. Не является юридической или инвестиционной рекомендацией."
        }
      ]
    }
  },
  {
    "slug": "wisman-bali-september-2026-okupansi-hotel",
    "date": "2026-11-09",
    "ig": {
      "stat": "66,42%",
      "statL": "okupansi hotel bintang Bali, September 2026",
      "h": "Wisman turun musiman, okupansi Bali tetap tertinggi",
      "pts": [
        "650.169 wisman pada September, turun 5,22% dari Agustus",
        "Januari–September 2026: 5,24 juta kunjungan, turun 1,15%",
        "Australia teratas: 165.100 kunjungan pada September"
      ],
      "arti": "Hitung hasil sewa villa dengan asumsi okupansi konservatif dan perhitungkan musim sepi."
    },
    "sources": [
      {
        "t": "detikBali – Kunjungan turis asing ke Bali susut 5,22% pada September 2026 (2 Nov 2026)",
        "u": "https://www.detik.com/bali/bisnis/d-8735304/kunjungan-turis-asing-ke-bali-susut-5-22-pada-september-2026"
      },
      {
        "t": "ANTARA Bali – Dalam tiga bulan terakhir, kedatangan wisman di Bali meningkat (2 Nov 2026)",
        "u": "https://bali.antaranews.com/berita/417671/dalam-tiga-bulan-terakhir-kedatangan-wisman-di-bali-meningkat"
      },
      {
        "t": "Kontan – BPS: tingkat hunian hotel berbintang turun, hanya 51,78% pada September 2026 (2 Nov 2026)",
        "u": "https://nasional.kontan.co.id/news/bps-tingkat-hunian-hotel-berbintang-turun-hanya-5178-pada-september-2026"
      }
    ],
    "id": {
      "tag": "Pasar",
      "title": "Wisman ke Bali turun 5,22% pada September 2026, okupansi hotel bintang tetap tertinggi nasional",
      "summary": "BPS mencatat 650.169 kunjungan wisman ke Bali pada September 2026, turun dari Agustus karena faktor musiman. Tingkat hunian hotel bintang di Bali 66,42%, tertinggi di Indonesia.",
      "body": [
        {
          "p": "BPS Provinsi Bali mencatat 650.169 kunjungan wisatawan mancanegara pada September 2026, turun 5,22% dibanding Agustus 2026 (685.994 kunjungan). Kepala BPS Bali Agus Gede Hendrayana Hermawan menyebut penurunan ini bersifat musiman, pola yang juga terlihat dua tahun sebelumnya. Hampir seluruh wisman masuk lewat Bandara Ngurah Rai."
        },
        {
          "h": "Data utama"
        },
        {
          "ul": [
            "Lima negara asal teratas pada September: Australia 165.100, Tiongkok 54.284, India 41.645, Jepang 30.322, dan Prancis 28.405 kunjungan. Kelimanya menyumbang hampir 50% kunjungan.",
            "Kumulatif Januari–September 2026: 5.237.128 kunjungan, turun 1,15% dibanding periode yang sama 2025.",
            "Dibanding Agustus, kunjungan dari Eropa turun 18,1%, sedangkan dari Oseania naik 1,4%.",
            "Tingkat penghunian kamar (TPK) hotel bintang di Bali pada September 2026 mencapai 66,42%, tertinggi di antara semua provinsi. Rata-rata nasional 51,78%."
          ]
        },
        {
          "h": "Artinya bagi investor"
        },
        {
          "p": "Permintaan di Bali masih yang terkuat di Indonesia, tetapi jumlah wisman tahun ini relatif datar dibanding 2025, sementara pasokan kamar hotel dan villa terus bertambah. Investor villa sewa sebaiknya memakai asumsi okupansi yang konservatif, memperhitungkan bulan-bulan sepi, dan memilih lokasi serta konsep yang jelas berbeda dari pesaing. Ketergantungan pada beberapa pasar utama, terutama Australia, juga perlu masuk perhitungan risiko."
        },
        {
          "note": "Ringkasan data BPS dari pemberitaan media. Bukan nasihat investasi."
        }
      ]
    },
    "en": {
      "tag": "Market",
      "title": "Foreign arrivals to Bali fall 5.22% in September 2026, star-hotel occupancy still the highest in Indonesia",
      "summary": "Statistics Indonesia (BPS) recorded 650,169 foreign visits to Bali in September 2026, down from August due to seasonal factors. Star-hotel occupancy in Bali was 66.42%, the highest in the country.",
      "body": [
        {
          "p": "BPS Bali recorded 650,169 foreign tourist visits in September 2026, down 5.22% from August 2026 (685,994 visits). BPS Bali head Agus Gede Hendrayana Hermawan said the decline is seasonal, a pattern also seen in the previous two years. Almost all foreign visitors arrived through Ngurah Rai Airport."
        },
        {
          "h": "Key data"
        },
        {
          "ul": [
            "Top five source countries in September: Australia 165,100, China 54,284, India 41,645, Japan 30,322 and France 28,405 visits. Together they made up almost 50% of visits.",
            "January–September 2026 cumulative: 5,237,128 visits, down 1.15% from the same period of 2025.",
            "Compared with August, visits from Europe fell 18.1%, while visits from Oceania rose 1.4%.",
            "Star-hotel room occupancy (TPK) in Bali reached 66.42% in September 2026, the highest of any province. The national average was 51.78%."
          ]
        },
        {
          "h": "What it means for investors"
        },
        {
          "p": "Demand in Bali is still the strongest in Indonesia, but foreign arrivals this year are broadly flat against 2025, while hotel and villa supply keeps growing. Rental-villa investors should use conservative occupancy assumptions, factor in low-season months, and choose a location and concept that clearly stand out from the competition. Reliance on a few key markets, especially Australia, should also be part of the risk assessment."
        },
        {
          "note": "Summary of BPS data as reported by the media. Not investment advice."
        }
      ]
    },
    "ru": {
      "tag": "Рынок",
      "title": "Поток иностранных туристов на Бали в сентябре 2026 года снизился на 5,22%, загрузка звёздных отелей — по-прежнему самая высокая в стране",
      "summary": "Статистическое управление (BPS) зафиксировало 650 169 визитов иностранных туристов на Бали в сентябре 2026 года — меньше, чем в августе, из-за сезонности. Загрузка звёздных отелей на Бали составила 66,42%, это максимум по Индонезии.",
      "body": [
        {
          "p": "BPS провинции Бали зафиксировало 650 169 визитов иностранных туристов в сентябре 2026 года — на 5,22% меньше, чем в августе 2026 года (685 994 визита). Глава BPS Бали Агус Геде Хендраяна Хермаван назвал снижение сезонным: такая же картина наблюдалась и в два предыдущих года. Почти все иностранные туристы прибыли через аэропорт Нгурах-Рай."
        },
        {
          "h": "Основные данные"
        },
        {
          "ul": [
            "Пять ведущих стран в сентябре: Австралия — 165 100, Китай — 54 284, Индия — 41 645, Япония — 30 322 и Франция — 28 405 визитов. Вместе на них пришлось почти 50% визитов.",
            "За январь–сентябрь 2026 года: 5 237 128 визитов, на 1,15% меньше, чем за тот же период 2025 года.",
            "По сравнению с августом поток из Европы снизился на 18,1%, а из Океании вырос на 1,4%.",
            "Загрузка номеров (TPK) звёздных отелей на Бали в сентябре 2026 года составила 66,42% — самый высокий показатель среди всех провинций. Средний показатель по стране — 51,78%."
          ]
        },
        {
          "h": "Что это значит для инвесторов"
        },
        {
          "p": "Спрос на Бали по-прежнему самый сильный в Индонезии, но число иностранных туристов в этом году в целом на уровне 2025 года, тогда как предложение отелей и вилл продолжает расти. Инвесторам в арендные виллы стоит закладывать консервативную загрузку, учитывать месяцы низкого сезона и выбирать локацию и концепцию, заметно отличающиеся от конкурентов. Зависимость от нескольких ключевых рынков, особенно Австралии, тоже стоит учитывать при оценке рисков."
        },
        {
          "note": "Обзор данных BPS по сообщениям СМИ. Не является инвестиционной рекомендацией."
        }
      ]
    }
  },
  {
    "slug": "terowongan-gatsu-canggu-pinjaman-ditunda",
    "date": "2026-11-09",
    "ig": {
      "stat": "Rp1,67 T",
      "statL": "rencana pinjaman Badung yang ditunda dari APBD 2027",
      "h": "Terowongan Gatsu–Canggu ditunda, target mulai 2028",
      "pts": [
        "Pembebasan lahan sulit, jalan diubah menjadi terowongan",
        "2027: kajian dan dokumen dibiayai PAD Badung",
        "Rencana: terowongan utama 2,4 km, biaya ±Rp3,5 triliun"
      ],
      "arti": "Macet Canggu–Kerobokan belum akan cepat terurai; nilai properti dari akses saat ini, bukan janji proyek."
    },
    "sources": [
      {
        "t": "Majalah Fakta – Tak ada relokasi, Pemkab Badung batalkan rencana utang daerah Rp1,67 triliun di APBD 2027 (29 Okt 2026)",
        "u": "https://majalahfakta.id/tak-ada-relokasi-pemkab-badung-batalkan-rencana-utang-daerah-rp167-triliun-di-apbd-2027/"
      },
      {
        "t": "Bali Post – DPRD Badung dukung penundaan pinjaman Rp1,6 triliun, minta proyek infrastruktur dikaji lebih matang (1 Nov 2026)",
        "u": "https://www.balipost.com/news/2026/11/01/593566/DPRD-Badung-Dukung-Penundaan-Pinjaman...html"
      },
      {
        "t": "Warta Bali – Terowongan ruas Gatsu Barat–Canggu diperkirakan telan Rp3,5 triliun (22 Sep 2026)",
        "u": "https://wartabalionline.com/2026/09/22/terowongan-ruas-gatsu-barat-canggu-diperkirakan-telan-rp35-triliun/"
      }
    ],
    "id": {
      "tag": "Infrastruktur",
      "title": "Badung tunda pinjaman Rp1,67 triliun, terowongan Gatsu Barat–Canggu ditargetkan mulai dibangun 2028",
      "summary": "Pemkab Badung batal memasukkan pinjaman baru Rp1,67 triliun ke RAPBD 2027 karena proyek jalan Gatsu–Canggu, yang kini dirancang menjadi terowongan, belum siap dibangun. Persiapan 2027 dibiayai PAD.",
      "body": [
        {
          "p": "Dalam rapat paripurna DPRD Badung pada 29 Oktober 2026, Pemkab Badung menunda rencana pinjaman daerah baru Rp1,67 triliun di RAPBD 2027. Dana itu semula untuk mengurai kemacetan parah di koridor Gatot Subroto Barat–Canggu yang melintasi Kuta Utara dan Mengwi. Bupati Badung I Wayan Adi Arnawa menyebut proyek belum bisa dieksekusi pada 2027, sehingga meminjam pada tahun itu hanya menambah beban bunga dan cicilan. \"Buat apa kami pinjam uang?\" katanya."
        },
        {
          "p": "Pembebasan lahan di kawasan padat ternyata sulit karena banyak rumah dan usaha tidak bisa direlokasi. Karena itu konsep proyek diubah dari jalan biasa menjadi jaringan terowongan bawah tanah. Pada 2027, kajian teknis, studi kelayakan, dan dokumen administrasi dibiayai PAD Badung, sementara konstruksi fisik ditargetkan bertahap mulai 2028. Ketua DPRD Badung I Gusti Anom Gumanti mendukung penundaan ini dan meminta persiapan tetap berjalan."
        },
        {
          "h": "Gambaran rencana (masih kajian)"
        },
        {
          "ul": [
            "Ruas Gatsu Barat–Canggu sekitar 3,2 km, dengan terowongan utama 2,4 km di kedalaman sekitar 15 meter (PUPR Badung, September 2026).",
            "Biaya terowongan diperkirakan sekitar Rp3,5 triliun. Badung menjajaki kerja sama dengan perusahaan Tiongkok Shanghai Tunnel Engineering Co. (STEC).",
            "Bila jadi dibangun, Badung berencana menerapkan jalan berbayar elektronik (ERP) di ruas ini."
          ]
        },
        {
          "h": "Artinya bagi buyer dan investor"
        },
        {
          "p": "Solusi macet Canggu–Kerobokan belum akan terasa dalam waktu dekat: konstruksi paling cepat dimulai 2028 dan masih bergantung pada pinjaman baru. Nilai properti di Canggu, Berawa, dan Kerobokan sebaiknya dinilai dari akses yang ada saat ini, bukan dari janji infrastruktur. Pemilik lahan di sepanjang koridor sebaiknya memantau penetapan trase final, karena terowongan dan jalan aksesnya bisa memengaruhi lahan di sekitarnya."
        },
        {
          "note": "Ringkasan berita. Rencana, biaya, dan jadwal proyek masih dapat berubah. Bukan nasihat investasi."
        }
      ]
    },
    "en": {
      "tag": "Infrastructure",
      "title": "Badung postpones IDR 1.67 trillion loan, Gatsu Barat–Canggu tunnel now targeted to start in 2028",
      "summary": "Badung Regency dropped a new IDR 1.67 trillion loan from its draft 2027 budget because the Gatsu–Canggu road project, now redesigned as a tunnel, is not ready for construction. Preparation in 2027 will be funded from local revenue.",
      "body": [
        {
          "p": "At a Badung council plenary session on 29 October 2026, the regency government postponed a planned new regional loan of IDR 1.67 trillion in the draft 2027 budget. The money was originally meant to ease severe congestion on the Gatot Subroto Barat–Canggu corridor through North Kuta and Mengwi. Badung Regent I Wayan Adi Arnawa said the project cannot be executed in 2027, so borrowing that year would only add interest and repayment costs. \"Why would we borrow money?\" he said."
        },
        {
          "p": "Land acquisition in the densely built area proved difficult because many homes and businesses cannot be relocated. The concept was therefore changed from a conventional road to an underground tunnel network. In 2027, technical studies, a feasibility study and administrative documents will be funded from Badung's own revenue (PAD), while physical construction is targeted to start in stages from 2028. Badung council chair I Gusti Anom Gumanti backed the postponement and asked that preparations continue."
        },
        {
          "h": "Outline of the plan (still under study)"
        },
        {
          "ul": [
            "The Gatsu Barat–Canggu segment is about 3.2 km, with a 2.4 km main tunnel roughly 15 metres underground (Badung Public Works, September 2026).",
            "The tunnel is estimated to cost about IDR 3.5 trillion. Badung is exploring cooperation with Chinese firm Shanghai Tunnel Engineering Co. (STEC).",
            "If built, Badung plans electronic road pricing (ERP) on this segment."
          ]
        },
        {
          "h": "What it means for buyers and investors"
        },
        {
          "p": "Relief from Canggu–Kerobokan traffic will not come soon: construction starts in 2028 at the earliest and still depends on a new loan. Property in Canggu, Berawa and Kerobokan should be valued on today's access, not on promised infrastructure. Landowners along the corridor should watch for the final alignment, as the tunnel and its access roads could affect nearby land."
        },
        {
          "note": "News summary. Project plans, costs and timelines may change. Not investment advice."
        }
      ]
    },
    "ru": {
      "tag": "Инфраструктура",
      "title": "Бадунг откладывает заём 1,67 трлн рупий, строительство тоннеля Гатсу-Барат – Чангу планируют начать в 2028 году",
      "summary": "Округ Бадунг исключил новый заём 1,67 трлн рупий из проекта бюджета на 2027 год: проект дороги Гатсу – Чангу, переделанный в тоннель, ещё не готов к строительству. Подготовку в 2027 году профинансируют из собственных доходов.",
      "body": [
        {
          "p": "На пленарном заседании совета Бадунга 29 октября 2026 года администрация округа отложила планируемый новый заём 1,67 трлн рупий в проекте бюджета на 2027 год. Средства предназначались для решения проблемы сильных пробок в коридоре Гатот-Суброто-Барат – Чангу через Северную Куту и Менгви. Глава округа Бадунг И Ваян Ади Арнава заявил, что в 2027 году проект реализовать нельзя, поэтому заём в этом году лишь добавит расходов на проценты и погашение. «Зачем нам брать деньги в долг?» — сказал он."
        },
        {
          "p": "Изъятие земли в плотной застройке оказалось сложным: многие дома и предприятия невозможно переселить. Поэтому концепцию изменили с обычной дороги на сеть подземных тоннелей. В 2027 году технические исследования, ТЭО и административные документы будут оплачены из собственных доходов Бадунга (PAD), а строительство планируется начинать поэтапно с 2028 года. Председатель совета Бадунга И Густи Аном Гуманти поддержал отсрочку и попросил продолжать подготовку."
        },
        {
          "h": "Контуры плана (пока на стадии исследований)"
        },
        {
          "ul": [
            "Участок Гатсу-Барат – Чангу длиной около 3,2 км, основной тоннель 2,4 км на глубине около 15 метров (управление общественных работ Бадунга, сентябрь 2026 года).",
            "Стоимость тоннеля оценивается примерно в 3,5 трлн рупий. Бадунг изучает сотрудничество с китайской компанией Shanghai Tunnel Engineering Co. (STEC).",
            "Если тоннель построят, Бадунг планирует ввести на участке электронную плату за проезд (ERP)."
          ]
        },
        {
          "h": "Что это значит для покупателей и инвесторов"
        },
        {
          "p": "Облегчения пробок между Чангу и Керобоканом в ближайшее время не будет: строительство начнётся не раньше 2028 года и всё ещё зависит от нового займа. Недвижимость в Чангу, Бераве и Керобокане стоит оценивать по нынешней доступности, а не по обещанной инфраструктуре. Владельцам земли вдоль коридора стоит следить за утверждением окончательной трассы: тоннель и подъездные дороги могут затронуть соседние участки."
        },
        {
          "note": "Обзор новостей. Планы, стоимость и сроки проекта могут измениться. Не является инвестиционной рекомендацией."
        }
      ]
    }
  },
  {
    "slug": "anantara-residences-ubud-payangan",
    "date": "2026-11-09",
    "ig": {
      "stat": "US$700rb",
      "statL": "harga indikatif mulai, villa Anantara di Payangan",
      "h": "Villa bermerek Anantara di Ubud mulai dipasarkan",
      "pts": [
        "15 villa berkolam pribadi, tipe 1 dan 2 kamar",
        "Dikembangkan Minor International bersama WIKA Realty",
        "Ada program sewa yang dikelola penuh oleh Anantara"
      ],
      "arti": "Patokan baru villa bermerek non-pantai; bandingkan premi merek dengan villa biasa yang lebih luas."
    },
    "sources": [
      {
        "t": "Yahoo News Singapore – Anantara-branded villas in Bali up for sale with prices from US$700,000 (19 Okt 2026)",
        "u": "https://sg.news.yahoo.com/anantara-branded-villas-bali-sale-083747648.html"
      },
      {
        "t": "TheFinance.sg – These 15 new Bali villas start from S$897K (18 Okt 2026)",
        "u": "https://thefinance.sg/2026/10/18/these-15-new-bali-villas-start-from-s897k-each-comes-with-a-private-pool-and-5-star-resort-services/"
      }
    ],
    "id": {
      "tag": "Proyek",
      "title": "Anantara Residences Ubud dipasarkan: 15 villa di Payangan mulai sekitar US$700.000",
      "summary": "Minor International dan WIKA Realty meluncurkan penjualan 15 villa berkolam pribadi bermerek Anantara di Payangan, Gianyar, dengan harga indikatif mulai sekitar US$700.000.",
      "body": [
        {
          "p": "Minor International, pemilik merek Anantara, bersama pengembang BUMN PT Wijaya Karya Realty (WIKA Realty) meluncurkan penjualan Anantara Residences Ubud Bali pada Oktober 2026, seperti dilaporkan Yahoo News Singapore pada 19 Oktober 2026. Proyek berada di Payangan, Gianyar, sekitar 35 menit di utara pusat Ubud, bersebelahan dengan resort Anantara Ubud Bali berkapasitas 85 kamar yang dibuka pada Oktober 2024."
        },
        {
          "h": "Fakta proyek"
        },
        {
          "ul": [
            "15 villa berkolam pribadi: tipe 1 kamar (1.163 sq ft, sekitar 108 m²) dan 2 kamar (1.765 sq ft, sekitar 164 m²).",
            "Harga indikatif mulai sekitar US$700.000.",
            "Pemilik mendapat akses fasilitas resort (spa, pusat kebugaran, kids club, butler 24 jam) dan bisa ikut program sewa yang dikelola penuh oleh Anantara.",
            "Desain oleh Aboday (Jakarta), interior oleh EDC International (Malaysia)."
          ]
        },
        {
          "p": "Menurut Micah Tamthai, Group COO Lifestyle & Real Estate Minor International, minat datang dari pembeli Jakarta dan Surabaya, serta dari Singapura, Hong Kong, Australia, Amerika Serikat, dan Inggris. Status kepemilikan (hak milik atau sewa) dan jadwal selesai tidak disebutkan dalam laporan."
        },
        {
          "h": "Artinya bagi buyer dan investor"
        },
        {
          "p": "Harga ini menjadi patokan baru villa bermerek di luar kawasan pantai: sekitar US$700.000 untuk villa 1 kamar seluas sekitar 108 m². Pembeli perlu membandingkan premi merek dengan villa non-merek di Ubud atau Bukit yang bisa jadi lebih luas untuk anggaran serupa. Sebelum membeli, minta kejelasan status tanah dan masa sewa, biaya pengelolaan, serta skema bagi hasil program sewa."
        },
        {
          "note": "Ringkasan berita. Bukan nasihat investasi."
        }
      ]
    },
    "en": {
      "tag": "Projects",
      "title": "Anantara Residences Ubud launched: 15 villas in Payangan from about US$700,000",
      "summary": "Minor International and WIKA Realty have launched sales of 15 Anantara-branded private-pool villas in Payangan, Gianyar, with indicative prices from about US$700,000.",
      "body": [
        {
          "p": "Minor International, owner of the Anantara brand, and state-owned developer PT Wijaya Karya Realty (WIKA Realty) launched sales of Anantara Residences Ubud Bali in October 2026, Yahoo News Singapore reported on 19 October 2026. The project is in Payangan, Gianyar, about 35 minutes north of central Ubud, next to the 85-key Anantara Ubud Bali Resort, which opened in October 2024."
        },
        {
          "h": "Project facts"
        },
        {
          "ul": [
            "15 private-pool villas: one-bedroom (1,163 sq ft, about 108 m²) and two-bedroom (1,765 sq ft, about 164 m²).",
            "Indicative prices from about US$700,000.",
            "Owners get access to resort facilities (spa, fitness centre, kids' club, 24-hour butler) and can join a rental programme fully managed by Anantara.",
            "Design by Aboday (Jakarta), interiors by EDC International (Malaysia)."
          ]
        },
        {
          "p": "According to Micah Tamthai, Minor International's Group COO of Lifestyle & Real Estate, interest comes from buyers in Jakarta and Surabaya as well as Singapore, Hong Kong, Australia, the United States and the United Kingdom. Tenure (freehold or leasehold) and the completion date were not stated in the report."
        },
        {
          "h": "What it means for buyers and investors"
        },
        {
          "p": "This price sets a new benchmark for branded villas away from the beach: about US$700,000 for a one-bedroom villa of about 108 m². Buyers should weigh the brand premium against non-branded villas in Ubud or the Bukit, which may offer more space for a similar budget. Before buying, get clarity on the land status and lease term, management fees and the rental-programme revenue split."
        },
        {
          "note": "News summary. Not investment advice."
        }
      ]
    },
    "ru": {
      "tag": "Проекты",
      "title": "Старт продаж Anantara Residences Ubud: 15 вилл в Паянгане от примерно 700 000 долларов США",
      "summary": "Minor International и WIKA Realty начали продажи 15 вилл с собственными бассейнами под брендом Anantara в Паянгане (Гианьяр) по ориентировочной цене от примерно 700 000 долларов США.",
      "body": [
        {
          "p": "Minor International, владелец бренда Anantara, и государственный девелопер PT Wijaya Karya Realty (WIKA Realty) в октябре 2026 года начали продажи Anantara Residences Ubud Bali, сообщило Yahoo News Singapore 19 октября 2026 года. Проект находится в Паянгане (Гианьяр), примерно в 35 минутах к северу от центра Убуда, рядом с курортом Anantara Ubud Bali на 85 номеров, открытым в октябре 2024 года."
        },
        {
          "h": "Факты о проекте"
        },
        {
          "ul": [
            "15 вилл с собственными бассейнами: с одной спальней (1163 кв. фута, около 108 м²) и с двумя спальнями (1765 кв. футов, около 164 м²).",
            "Ориентировочная цена — от примерно 700 000 долларов США.",
            "Владельцы получают доступ к инфраструктуре курорта (спа, фитнес-центр, детский клуб, круглосуточный дворецкий) и могут участвовать в программе аренды под полным управлением Anantara.",
            "Архитектура — Aboday (Джакарта), интерьеры — EDC International (Малайзия)."
          ]
        },
        {
          "p": "По словам Мики Тамтая, группового операционного директора Minor International по направлению Lifestyle & Real Estate, интерес проявляют покупатели из Джакарты и Сурабаи, а также из Сингапура, Гонконга, Австралии, США и Великобритании. Форма владения (собственность или аренда) и срок завершения в материале не указаны."
        },
        {
          "h": "Что это значит для покупателей и инвесторов"
        },
        {
          "p": "Эта цена задаёт новый ориентир для брендированных вилл вдали от пляжа: около 700 000 долларов за виллу с одной спальней площадью около 108 м². Покупателям стоит сравнить премию за бренд с небрендированными виллами в Убуде или на Буките, которые за сопоставимый бюджет могут быть просторнее. Перед покупкой уточните статус земли и срок аренды, расходы на управление и распределение дохода в программе аренды."
        },
        {
          "note": "Обзор новостей. Не является инвестиционной рекомендацией."
        }
      ]
    }
  },
  {
    "slug": "trem-bandara-ngurah-rai-canggu",
    "date": "2026-11-08",
    "ig": {
      "stat": "30 menit",
      "statL": "target waktu tempuh trem Bandara Ngurah Rai–Canggu",
      "h": "Trem listrik Bandara–Canggu disiapkan KAI",
      "pts": [
        "±12 km lewat Kuta, Legian, Seminyak; tiap 10 menit",
        "Target groundbreaking Maret 2027, rute penuh 2029",
        "Anggaran sekitar Rp2 triliun lebih (Dirut KAI)"
      ],
      "arti": "Akses Canggu–bandara bisa jauh lebih cepat, tapi rute & lokasi stasiun final masih dikaji."
    },
    "sources": [
      {
        "t": "Katadata – KAI bakal bangun kereta di Bali, rute Ngurah Rai sampai Canggu (5 Nov 2026)",
        "u": "https://katadata.co.id/berita/industri/6aec6297e4e9d/kai-bakal-bangun-kereta-di-bali-rute-ngurah-rai-sampai-canggu"
      },
      {
        "t": "ANTARA Bali – Pemprov Bali dan KAI kerja sama kembangkan trem berbasis baterai rute Bandara–Canggu (2 Sep 2026)",
        "u": "https://bali.antaranews.com/berita/412671/pemprov-bali-dan-kai-kerja-sama-kembangkan-trem-berbasis-baterai-rute-bandara-canggu"
      },
      {
        "t": "Investortrust – Menhub wanti-wanti proyek trem Bali: jangan cuma di atas kertas (15 Sep 2026)",
        "u": "https://investortrust.id/business/116335/menhub-wanti-wanti-proyek-trem-bali-jangan-cuma-di-atas-kertas"
      },
      {
        "t": "detikBali – Proyek trem Bali dimulai 2027 (6 Agu 2026)",
        "u": "https://www.detik.com/bali/bisnis/d-8607144/proyek-trem-bali-dimulai-2027"
      }
    ],
    "id": {
      "tag": "Infrastruktur",
      "title": "Trem listrik Bandara Ngurah Rai–Canggu disiapkan, anggaran sekitar Rp2 triliun",
      "summary": "KAI menyiapkan trem listrik berbasis baterai sepanjang ±12 km dari bandara lewat Kuta, Legian, dan Seminyak ke Canggu. Groundbreaking ditargetkan Maret 2027.",
      "body": [
        {
          "p": "PT Kereta Api Indonesia (KAI) menyiapkan layanan kereta di Bali dari Bandara I Gusti Ngurah Rai ke utara, melewati Kuta, Legian, dan Seminyak, dengan ujung di Canggu. Dalam konferensi pers di Istana Kepresidenan pada 5 November 2026, Direktur Utama KAI Bobby Rasyidin menyebut anggarannya sekitar Rp2 triliun lebih dan proyek akan dikerjakan langsung oleh KAI."
        },
        {
          "p": "Sebelumnya, pada 1 September 2026 di Denpasar, Pemprov Bali, Pemkab Badung, dan KAI menandatangani nota kesepahaman untuk kajian dan koordinasi proyek ini."
        },
        {
          "h": "Rencana yang sudah diumumkan"
        },
        {
          "ul": [
            "Moda: trem listrik berbasis baterai, tanpa kabel di atas, sepanjang sekitar 12 km.",
            "Tahap 1: Ngurah Rai–Legian. Tahap 2: dilanjutkan ke Canggu.",
            "Target: groundbreaking Maret 2027, segmen pertama beroperasi 2028, rute penuh 2029.",
            "Waktu tempuh sekitar 30 menit, trem tiap 10 menit, hingga 60.000 penumpang per hari."
          ]
        },
        {
          "p": "Langkah berikutnya adalah kajian teknis, konsultasi publik, dan pelibatan desa adat. Menteri Perhubungan Dudy Purwagandhi mendukung rencana ini dan meminta proyek berjalan cepat, \"jangan di atas kertas saja\". Koridor Canggu–bandara saat ini kerap macet hingga hampir 15 km. Pemkab Badung juga berencana melebarkan jalan utama menjadi 24 meter."
        },
        {
          "h": "Artinya bagi buyer dan pemilik lahan"
        },
        {
          "p": "Bila terwujud, akses dari Canggu, Berawa, dan sekitarnya ke bandara akan jauh lebih mudah, dan properti di dekat koridor bisa makin diminati. Namun proyek masih tahap kajian, sementara rute detail dan lokasi stasiun belum ditetapkan. Jangan membeli hanya karena rencana ini. Pemilik lahan di tepi jalan utama sebaiknya ikut memantau rencana pelebaran jalan."
        },
        {
          "note": "Ringkasan berita. Rencana dan jadwal proyek masih dapat berubah. Bukan nasihat investasi."
        }
      ]
    },
    "en": {
      "tag": "Infrastructure",
      "title": "Battery tram planned from Ngurah Rai Airport to Canggu, budget around IDR 2 trillion",
      "summary": "KAI is preparing a battery-powered electric tram of about 12 km from the airport through Kuta, Legian and Seminyak to Canggu. Groundbreaking is targeted for March 2027.",
      "body": [
        {
          "p": "State railway company PT Kereta Api Indonesia (KAI) is preparing a rail service in Bali running north from I Gusti Ngurah Rai Airport through Kuta, Legian and Seminyak, ending in Canggu. At a press conference at the Presidential Palace on 5 November 2026, KAI President Director Bobby Rasyidin said the budget is a little over IDR 2 trillion and that KAI will build the project itself."
        },
        {
          "p": "Earlier, on 1 September 2026 in Denpasar, the Bali Provincial Government, the Badung Regency Government and KAI signed a memorandum of understanding to study and coordinate the project."
        },
        {
          "h": "What has been announced"
        },
        {
          "ul": [
            "Mode: a battery-powered electric tram without overhead wires, about 12 km long.",
            "Phase 1: Ngurah Rai–Legian. Phase 2: extended to Canggu.",
            "Targets: groundbreaking in March 2027, first segment operating in 2028, full route in 2029.",
            "Travel time around 30 minutes, a tram every 10 minutes, up to 60,000 passengers per day."
          ]
        },
        {
          "p": "Next steps are technical studies, public consultation and the involvement of customary villages. Transport Minister Dudy Purwagandhi supports the plan and has asked for quick progress, saying it must not stay \"just on paper\". The Canggu–airport corridor is often jammed for almost 15 km. Badung Regency also plans to widen the main road to 24 metres."
        },
        {
          "h": "What it means for buyers and landowners"
        },
        {
          "p": "If it goes ahead, getting from Canggu, Berawa and nearby areas to the airport will become much easier, and property near the corridor could see stronger demand. However, the project is still at the study stage, and the detailed route and station locations have not been set. Do not buy on the strength of this plan alone. Owners of land along the main road should also keep an eye on the road-widening plan."
        },
        {
          "note": "News summary. Project plans and timelines may change. Not investment advice."
        }
      ]
    },
    "ru": {
      "tag": "Инфраструктура",
      "title": "Трамвай на батареях от аэропорта Нгурах-Рай до Чангу: бюджет около 2 трлн рупий",
      "summary": "KAI готовит электрический трамвай на батареях длиной около 12 км от аэропорта через Куту, Легиан и Семиньяк до Чангу. Начало строительства запланировано на март 2027 года.",
      "body": [
        {
          "p": "Государственная железнодорожная компания PT Kereta Api Indonesia (KAI) готовит на Бали железнодорожное сообщение от аэропорта И Густи Нгурах-Рай на север через Куту, Легиан и Семиньяк с конечной точкой в Чангу. На пресс-конференции в Президентском дворце 5 ноября 2026 года президент-директор KAI Бобби Расьидин сообщил, что бюджет составит чуть более 2 трлн рупий и KAI будет строить проект самостоятельно."
        },
        {
          "p": "Ранее, 1 сентября 2026 года в Денпасаре, правительство провинции Бали, администрация округа Бадунг и KAI подписали меморандум о взаимопонимании для изучения и координации проекта."
        },
        {
          "h": "Что объявлено"
        },
        {
          "ul": [
            "Вид транспорта: электрический трамвай на батареях без контактной сети, длина около 12 км.",
            "Этап 1: Нгурах-Рай – Легиан. Этап 2: продление до Чангу.",
            "Сроки: начало строительства в марте 2027 года, первый участок в 2028 году, весь маршрут в 2029 году.",
            "Время в пути около 30 минут, трамвай каждые 10 минут, до 60 000 пассажиров в день."
          ]
        },
        {
          "p": "Следующие шаги: технические исследования, общественные консультации и участие традиционных деревень. Министр транспорта Дуди Пурвагандхи поддерживает план и призывает двигаться быстро, «а не только на бумаге». Коридор Чангу – аэропорт часто стоит в пробке длиной почти 15 км. Округ Бадунг также планирует расширить главную дорогу до 24 метров."
        },
        {
          "h": "Что это значит для покупателей и владельцев земли"
        },
        {
          "p": "Если проект будет реализован, добираться из Чангу, Берава и окрестностей до аэропорта станет гораздо проще, а спрос на недвижимость рядом с коридором может вырасти. Однако проект пока на стадии исследований, точный маршрут и расположение станций ещё не определены. Не покупайте только из-за этого плана. Владельцам земли вдоль главной дороги стоит также следить за планом расширения дороги."
        },
        {
          "note": "Обзор новостей. Планы и сроки проекта могут измениться. Не является инвестиционной рекомендацией."
        }
      ]
    }
  },
  {
    slug: "investasi-bali-triwulan-3-2026",
    date: "2026-11-04",
    ig: {"stat":"Rp30,8 T","statL":"realisasi investasi Bali s.d. triwulan III 2026","h":"Badung menyerap lebih dari separuh investasi Bali","pts":["Badung (termasuk Kuta Selatan) Rp18,22 triliun, terbesar di Bali","58,8% modal asing; Prancis, Rusia, Australia teratas","Perumahan & perkantoran jadi sektor favorit PMA: Rp8,49 triliun"],"arti":"Minat investor asing ke properti hunian di Badung masih kuat."},
    sources: [{ t: "Warta Bali Online – Investasi Prancis di Bali capai Rp2,33 triliun (3 Nov 2026)", u: "https://wartabalionline.com/2026/11/03/investasi-prancis-di-bali-capai-rp233-triliun-jadi-yang-terbesar-kalahkan-rusia-dan-australia/" }],
    id: { tag: "Investasi", title: "Investasi di Bali tembus Rp30,8 triliun hingga triwulan III 2026, Badung paling besar",
      summary: "Modal asing menyumbang hampir 59%. Prancis jadi negara investor terbesar, dan sektor perumahan-perkantoran menjadi tujuan utama modal asing.",
      body: [
        { p: "DPMPTSP Provinsi Bali mencatat realisasi investasi di Bali hingga triwulan III 2026 mencapai Rp30,80 triliun, atau 64% dari target tahun ini sebesar Rp47,93 triliun. Sekitar 58,8% berasal dari penanaman modal asing (PMA) dan 41,2% dari dalam negeri (PMDN)." },
        { h: "Badung menyerap lebih dari separuh" },
        { p: "Kabupaten Badung, yang mencakup Kuta Selatan dan Kuta Utara, mencatat investasi Rp18,22 triliun, terbesar di Bali, baik untuk PMA (Rp11,13 triliun) maupun PMDN (Rp7,09 triliun). Denpasar menyusul dengan Rp4,69 triliun dan Gianyar Rp4,25 triliun. Kawasan Sarbagita (Denpasar, Badung, Gianyar, Tabanan) menyerap sekitar 92% dari total investasi." },
        { h: "Negara dan sektor teratas" },
        { ul: [
          "Negara asal PMA terbesar: Prancis Rp2,33 triliun, Rusia Rp1,95 triliun, Australia Rp1,94 triliun, Singapura Rp1,69 triliun, Amerika Serikat Rp1,24 triliun.",
          "Sektor terbesar: hotel dan restoran Rp12,49 triliun, disusul perumahan, kawasan industri, dan perkantoran Rp9,35 triliun. Sektor terakhir ini justru yang terbesar untuk PMA, yaitu Rp8,49 triliun."
        ] },
        { p: "Bagi pemilik lahan, data ini menunjukkan minat investor asing ke properti hunian dan akomodasi masih kuat, terutama di Badung." },
        { note: "Ringkasan berita, bukan nasihat investasi." }
      ] },
    en: { tag: "Investment", title: "Bali investment reaches Rp30.8 trillion through Q3 2026, led by Badung",
      summary: "Foreign capital makes up almost 59%. France is the largest investor country, and housing and offices are the top destination for foreign money.",
      body: [
        { p: "Bali's provincial investment office (DPMPTSP) recorded Rp30.80 trillion of realised investment through Q3 2026, 64% of this year's Rp47.93 trillion target. About 58.8% came from foreign direct investment (PMA) and 41.2% from domestic investors (PMDN)." },
        { h: "Badung takes more than half" },
        { p: "Badung Regency, which covers South Kuta and North Kuta, recorded Rp18.22 trillion, the most in Bali for both foreign (Rp11.13 trillion) and domestic (Rp7.09 trillion) investment. Denpasar followed with Rp4.69 trillion and Gianyar with Rp4.25 trillion. The Sarbagita area (Denpasar, Badung, Gianyar, Tabanan) took about 92% of the total." },
        { h: "Top countries and sectors" },
        { ul: [
          "Largest foreign investors: France Rp2.33 trillion, Russia Rp1.95 trillion, Australia Rp1.94 trillion, Singapore Rp1.69 trillion, United States Rp1.24 trillion.",
          "Largest sectors: hotels and restaurants Rp12.49 trillion, then housing, industrial estates and offices Rp9.35 trillion. The latter is the largest sector for foreign investment, at Rp8.49 trillion."
        ] },
        { p: "For land owners, the figures show that foreign interest in residential and accommodation property remains strong, especially in Badung." },
        { note: "News summary, not investment advice." }
      ] },
    ru: { tag: "Инвестиции", title: "Инвестиции на Бали за три квартала 2026 года — 30,8 трлн рупий, лидирует Бадунг",
      summary: "Почти 59% — иностранный капитал. Крупнейший инвестор — Франция, а главное направление для иностранных денег — жильё и офисы.",
      body: [
        { p: "По данным инвестиционного ведомства провинции Бали (DPMPTSP), за январь–сентябрь 2026 года реализовано инвестиций на 30,80 трлн рупий — 64% годового плана в 47,93 трлн. Около 58,8% — прямые иностранные инвестиции (PMA), 41,2% — внутренние (PMDN)." },
        { h: "Бадунг — больше половины" },
        { p: "Округ Бадунг, куда входят Южная и Северная Кута, получил 18,22 трлн рупий — больше всех на Бали как по иностранным (11,13 трлн), так и по внутренним (7,09 трлн) инвестициям. Далее Денпасар — 4,69 трлн и Гианьяр — 4,25 трлн. На район Сарбагита (Денпасар, Бадунг, Гианьяр, Табанан) пришлось около 92% всех вложений." },
        { h: "Страны и отрасли" },
        { ul: [
          "Крупнейшие иностранные инвесторы: Франция — 2,33 трлн, Россия — 1,95 трлн, Австралия — 1,94 трлн, Сингапур — 1,69 трлн, США — 1,24 трлн рупий.",
          "Крупнейшие отрасли: отели и рестораны — 12,49 трлн, затем жильё, промзоны и офисы — 9,35 трлн. Для иностранцев именно этот сектор — первый: 8,49 трлн рупий."
        ] },
        { p: "Для владельцев земли это сигнал: интерес иностранцев к жилой и гостиничной недвижимости остаётся высоким, особенно в Бадунге." },
        { note: "Обзор новостей, не инвестиционная рекомендация." }
      ] }
  },
  {
    slug: "buva-rights-issue-uluwatu",
    date: "2026-11-04",
    ig: {"stat":"Rp1,53 T","statL":"rights issue PT Bukit Uluwatu Villa Tbk (BUVA)","h":"Ratusan miliar mengalir ke proyek di Uluwatu","pts":["Rp426,3 miliar untuk resort baru di lahan ±3,9 ha Uluwatu","Rp390,3 miliar untuk infrastruktur Uluwatu Estate","Target rampung kuartal IV 2028–2029"],"arti":"Modal institusi masih masuk ke Uluwatu — kawasan sekitarnya ikut dilirik investor."},
    sources: [
      { t: "InvestorTrust – Emiten Hapsoro (BUVA) rancang rights issue Rp1,54 triliun (6 Okt 2026)", u: "https://investortrust.id/market/118452/emiten-hapsoro-buva-rancang-rights-issue-rp-1-54-triliun-dana-ditujukan-untuk-ini" },
      { t: "Kontan – Bukit Uluwatu (BUVA) rights issue Rp1,53 triliun, ada empat pembeli siaga (4 Agu 2026)", u: "https://investasi.kontan.co.id/news/bukit-uluwatu-buva-rights-issue-rp-153-triliun-ada-empat-pembeli-siaga" }
    ],
    id: { tag: "Developer", title: "Bukit Uluwatu Villa (BUVA) himpun Rp1,53 triliun, ratusan miliar untuk proyek di Uluwatu",
      summary: "Emiten properti dan hotel ini menyiapkan dana untuk resort baru di lahan 3,9 hektare dan infrastruktur Uluwatu Estate.",
      body: [
        { p: "PT Bukit Uluwatu Villa Tbk (BUVA), perusahaan properti dan hotel yang tercatat di Bursa Efek Indonesia, menggelar penambahan modal dengan hak memesan efek terlebih dahulu (rights issue) senilai sekitar Rp1,53 triliun. Perusahaan menerbitkan hingga 6,15 miliar saham baru dengan harga Rp250 per saham." },
        { h: "Rencana penggunaan dana di Bali" },
        { ul: [
          "Rp426,3 miliar ke PT Bukit Bali Permai. Dana ini dipakai untuk mengakuisisi PT Royal Uluwatu Residence (Rp199,3 miliar) dan menyuntik modalnya (Rp227,1 miliar) guna mengembangkan lahan sekitar 3,9 hektare di Uluwatu. Proyek \"West Resort\" ini ditargetkan rampung pada kuartal IV 2029.",
          "Rp390,3 miliar ke PT Bukit Permai Properti untuk infrastruktur Uluwatu Estate, seperti jalan, galeri seni, taman alam, dan fasilitas olahraga. Target selesai kuartal IV 2028.",
          "Rp150 miliar untuk renovasi total Alila Ubud, target selesai kuartal IV 2028."
        ] },
        { p: "Sisa dana dipakai untuk melunasi pinjaman di Bank Mandiri (Rp417,8 miliar) dan untuk infrastruktur resort terintegrasi di Lagoi, Bintan (Rp150 miliar)." },
        { h: "Kenapa ini menarik" },
        { p: "Proyek resort dan infrastruktur skala besar dari perusahaan terbuka menunjukkan modal institusi masih masuk ke Uluwatu. Kawasan di sekitar proyek seperti ini biasanya ikut mendapat perhatian investor." },
        { note: "Ringkasan berita, bukan rekomendasi saham atau nasihat investasi." }
      ] },
    en: { tag: "Developers", title: "Bukit Uluwatu Villa (BUVA) raises Rp1.53 trillion, hundreds of billions for Uluwatu projects",
      summary: "The listed property and hotel company is earmarking funds for a new resort on a 3.9-hectare site and for Uluwatu Estate infrastructure.",
      body: [
        { p: "PT Bukit Uluwatu Villa Tbk (BUVA), a property and hotel company listed on the Indonesia Stock Exchange, is running a rights issue worth about Rp1.53 trillion, offering up to 6.15 billion new shares at Rp250 each." },
        { h: "Planned use of funds in Bali" },
        { ul: [
          "Rp426.3 billion to PT Bukit Bali Permai, to acquire PT Royal Uluwatu Residence (Rp199.3 billion) and inject capital (Rp227.1 billion) to develop a roughly 3.9-hectare site in Uluwatu. The \"West Resort\" project is targeted for completion in Q4 2029.",
          "Rp390.3 billion to PT Bukit Permai Properti for Uluwatu Estate infrastructure such as roads, an art gallery, a natural park and sports facilities, targeted for Q4 2028.",
          "Rp150 billion for a full renovation of Alila Ubud, targeted for Q4 2028."
        ] },
        { p: "The rest goes to repaying a Bank Mandiri loan (Rp417.8 billion) and to infrastructure at an integrated resort in Lagoi, Bintan (Rp150 billion)." },
        { h: "Why it matters" },
        { p: "Large resort and infrastructure projects by a listed company show institutional capital is still flowing into Uluwatu. Areas around projects like this usually draw more investor attention." },
        { note: "News summary, not a stock recommendation or investment advice." }
      ] },
    ru: { tag: "Девелоперы", title: "Bukit Uluwatu Villa (BUVA) привлекает 1,53 трлн рупий, сотни миллиардов — на проекты в Улувату",
      summary: "Публичная гостиничная компания направит средства на новый курорт на участке 3,9 га и инфраструктуру Uluwatu Estate.",
      body: [
        { p: "PT Bukit Uluwatu Villa Tbk (BUVA) — компания в сфере недвижимости и отелей, торгующаяся на Индонезийской фондовой бирже, — проводит допэмиссию примерно на 1,53 трлн рупий: до 6,15 млрд новых акций по 250 рупий." },
        { h: "На что пойдут деньги на Бали" },
        { ul: [
          "426,3 млрд рупий — PT Bukit Bali Permai: покупка PT Royal Uluwatu Residence (199,3 млрд) и вложения в капитал (227,1 млрд) для освоения участка около 3,9 га в Улувату. Проект «West Resort» планируют завершить в IV квартале 2029 года.",
          "390,3 млрд рупий — PT Bukit Permai Properti на инфраструктуру Uluwatu Estate: дороги, арт-галерея, природный парк, спортивные объекты. Срок — IV квартал 2028 года.",
          "150 млрд рупий — полная реновация Alila Ubud, срок — IV квартал 2028 года."
        ] },
        { p: "Остальное — досрочное погашение кредита Bank Mandiri (417,8 млрд) и инфраструктура курорта в Лагое на острове Бинтан (150 млрд)." },
        { h: "Почему это важно" },
        { p: "Крупные курортные и инфраструктурные проекты публичной компании показывают, что институциональный капитал продолжает идти в Улувату. Районы рядом с такими проектами обычно привлекают больше внимания инвесторов." },
        { note: "Обзор новостей, не рекомендация по акциям и не инвестиционный совет." }
      ] }
  },
  {
    slug: "hotel-villa-dijual-asita-moratorium",
    date: "2026-11-04",
    ig: {"stat":"244","statL":"hotel & villa dipasarkan dijual di Bali","h":"Pasar aset hotel aktif, dari Ubud sampai Pecatu","pts":["Resort ±200 kamar di Pecatu, Uluwatu: Rp535 miliar","Hotel bintang 5 Nusa Dua, 176 kamar: Rp500 miliar","ASITA Bali usul moratorium akomodasi baru"],"arti":"Peluang membeli bisnis yang sudah berjalan — cek izin, kinerja & status lahan dengan teliti."},
    sources: [{ t: "BaliNews.id – 244 hotel dan vila Bali masuk pasar jual-beli, ASITA desak moratorium akomodasi (21 Sep 2026)", u: "https://balinews.id/244-hotel-dan-vila-bali-masuk-pasar-jual-beli-asita-desak-moratorium-akomodasi/" }],
    id: { tag: "Jual beli", title: "244 hotel dan villa di Bali dipasarkan dijual, termasuk resort Rp535 miliar di Pecatu",
      summary: "Iklan jual hotel dan villa ramai di marketplace. ASITA Bali meminta pemerintah mempertimbangkan penghentian sementara pembangunan akomodasi baru.",
      body: [
        { p: "Pemantauan BaliNews.id di marketplace OLX dengan kata kunci \"hotel\" di Bali menemukan 524 iklan properti, dan 244 di antaranya adalah hotel atau villa yang dijual. Lokasinya tersebar di Kuta, Seminyak, Canggu, Ubud, Nusa Dua, Pecatu, Sanur, dan Denpasar Selatan." },
        { h: "Contoh aset yang dipasarkan" },
        { ul: [
          "Resort di Pecatu, Uluwatu, dengan sekitar 200 kamar di bawah merek Swiss-Bel: Rp535 miliar.",
          "Hotel bintang lima di Nusa Dua dengan 176 kamar di atas lahan sekitar 22.291 m²: Rp500 miliar.",
          "Hotel bintang tiga di Ubud dengan 19 kamar yang masih beroperasi: sekitar Rp38 miliar."
        ] },
        { p: "Artikel itu menegaskan jumlah iklan bukan data resmi properti bermasalah. Penjualan aset bisa karena kebutuhan likuiditas, restrukturisasi, utang, pergantian pemilik, atau keputusan investor." },
        { h: "Sikap ASITA" },
        { p: "Ketua DPD ASITA Bali, I Putu Winastra, meminta pemerintah mempertimbangkan penghentian sementara pembangunan akomodasi baru dan menertibkan akomodasi tanpa izin. Menurutnya, pariwisata Bali sebaiknya fokus pada kualitas wisatawan, belanja, dan lama tinggal, bukan menambah kamar." },
        { p: "Bagi investor besar, pasar aset hotel yang aktif membuka peluang membeli bisnis yang sudah berjalan, bukan hanya membangun dari nol. Tetap periksa izin, kinerja, dan status lahannya dengan teliti." },
        { note: "Ringkasan berita, bukan nasihat investasi." }
      ] },
    en: { tag: "Deals", title: "244 Bali hotels and villas listed for sale, including a Rp535 billion resort in Pecatu",
      summary: "Hotel and villa sale listings are multiplying online. ASITA Bali urges the government to consider pausing new accommodation construction.",
      body: [
        { p: "BaliNews.id searched the OLX marketplace for \"hotel\" in Bali and found 524 property ads, of which 244 were hotels or villas for sale, across Kuta, Seminyak, Canggu, Ubud, Nusa Dua, Pecatu, Sanur and South Denpasar." },
        { h: "Examples on the market" },
        { ul: [
          "A resort in Pecatu, Uluwatu, with about 200 rooms under the Swiss-Bel brand: Rp535 billion.",
          "A five-star hotel in Nusa Dua with 176 rooms on about 22,291 m² of land: Rp500 billion.",
          "A three-star, 19-room hotel in Ubud, still operating: about Rp38 billion."
        ] },
        { p: "The article stresses the listing count is not official data on distressed properties. Assets can be sold for liquidity needs, restructuring, debt, ownership changes or investor decisions." },
        { h: "ASITA's position" },
        { p: "ASITA Bali chair I Putu Winastra asked the government to consider a temporary halt to new accommodation construction and to act on unlicensed accommodation. He said Bali tourism should focus on visitor quality, spending and length of stay rather than adding rooms." },
        { p: "For larger investors, an active hotel-asset market offers the chance to buy operating businesses rather than only building from scratch. Check licences, performance and land status carefully." },
        { note: "News summary, not investment advice." }
      ] },
    ru: { tag: "Сделки", title: "На продажу выставлены 244 отеля и виллы на Бали, включая курорт в Пекату за 535 млрд рупий",
      summary: "Объявлений о продаже отелей и вилл становится больше. Ассоциация ASITA Bali предлагает временно приостановить строительство нового жилья для туристов.",
      body: [
        { p: "BaliNews.id проанализировал маркетплейс OLX по запросу «hotel» на Бали: 524 объявления, из них 244 — продажа отелей и вилл. География — Кута, Семиньяк, Чангу, Убуд, Нуса-Дуа, Пекату, Санур и Южный Денпасар." },
        { h: "Примеры объектов" },
        { ul: [
          "Курорт в Пекату (Улувату), около 200 номеров под брендом Swiss-Bel: 535 млрд рупий.",
          "Пятизвёздочный отель в Нуса-Дуа, 176 номеров на участке около 22 291 м²: 500 млрд рупий.",
          "Трёхзвёздочный отель в Убуде на 19 номеров, работает: около 38 млрд рупий."
        ] },
        { p: "Издание подчёркивает: количество объявлений — не официальные данные о проблемных объектах. Причины продажи разные: потребность в деньгах, реструктуризация, долги, смена владельца или решение инвестора." },
        { h: "Позиция ASITA" },
        { p: "Глава ASITA Bali И Путу Винастра призвал власти рассмотреть временную остановку строительства новых гостиничных объектов и навести порядок с нелегальным жильём. По его словам, Бали стоит делать ставку на качество туристов, их расходы и длительность пребывания, а не на число номеров." },
        { p: "Для крупных инвесторов активный рынок гостиничных активов — возможность купить работающий бизнес, а не только строить с нуля. Но лицензии, показатели и статус земли нужно проверять очень внимательно." },
        { note: "Обзор новостей, не инвестиционная рекомендация." }
      ] }
  },
  {
    slug: "pipeline-hotel-mewah-jimbaran-uluwatu",
    date: "2026-11-04",
    ig: {"stat":"Rp4,8 jt","statL":"tarif kamar rata-rata per malam, Jimbaran–Uluwatu","h":"Jimbaran–Uluwatu catat tarif hotel tertinggi di Bali","pts":["±1.700 kamar mewah baru masuk pasar hingga 2029 (Colliers)","Pipeline 5.641 kamar di 45 hotel (Horwath HTL)","Nusa Dua: okupansi tertinggi, 79,2%"],"arti":"Lahan zona pariwisata dengan view laut di Bukit tetap diburu developer resort & villa."},
    sources: [
      { t: "Real Estate Asia – Bali to see around 1,700 new luxury hotel rooms until 2029 (21 Jul 2026)", u: "https://realestateasia.com/commercial-hotel/news/bali-see-around-1700-new-luxury-hotel-rooms-until-2029" },
      { t: "Horwath HTL – Bali Hotel & Branded Residences 2026 (Mar 2026)", u: "https://horwathhtl.com/publication/bali-hotel-branded-residences-2026/" }
    ],
    id: { tag: "Pasar hotel", title: "Hotel mewah terus bertambah: Jimbaran–Uluwatu catat tarif kamar tertinggi di Bali",
      summary: "Colliers memperkirakan sekitar 1.700 kamar mewah baru hingga 2029. Laporan Horwath HTL mencatat tarif rata-rata Jimbaran–Uluwatu Rp4,8 juta per malam.",
      body: [
        { p: "Dua laporan riset tahun ini memberi gambaran ke mana arah pembangunan hotel di Bali." },
        { h: "Colliers: 1.700 kamar mewah baru" },
        { p: "Colliers memperkirakan sekitar 1.700 kamar hotel baru masuk pasar dari semester II 2026 hingga 2029, seluruhnya di segmen mewah (bintang lima). Koridor pertumbuhan utama adalah Ubud dan Canggu, lalu Jimbaran, Uluwatu, dan Nusa Penida." },
        { h: "Horwath HTL: pipeline dan branded residences" },
        { ul: [
          "Pipeline aktif mencakup 5.641 kamar di 45 hotel, sebagian besar di Canggu, Jimbaran/Uluwatu, dan Ubud.",
          "Jimbaran dan Uluwatu mencatat tarif kamar rata-rata (ADR) tertinggi, yaitu Rp4,8 juta per malam.",
          "Nusa Dua mencatat okupansi tertinggi, 79,2%, didorong pasar MICE dan liburan.",
          "Lebih dari 70 proyek hunian yang dikelola operator hospitality sedang dipasarkan. Porsi penawaran freehold naik dari 12% menjadi 23%."
        ] },
        { h: "Artinya bagi pemilik dan investor tanah" },
        { p: "Tarif kamar yang tinggi di Jimbaran–Uluwatu menjelaskan mengapa lahan zona pariwisata dengan view laut di Bukit tetap dicari developer resort dan villa." },
        { note: "Ringkasan laporan riset pihak ketiga, bukan nasihat investasi." }
      ] },
    en: { tag: "Hotel market", title: "Luxury hotels keep coming: Jimbaran–Uluwatu has Bali's highest room rates",
      summary: "Colliers expects about 1,700 new luxury rooms by 2029. Horwath HTL puts the average rate in Jimbaran–Uluwatu at Rp4.8 million a night.",
      body: [
        { p: "Two research reports this year show where Bali's hotel development is heading." },
        { h: "Colliers: 1,700 new luxury rooms" },
        { p: "Colliers expects around 1,700 new hotel rooms to enter the market from the second half of 2026 to 2029, all in the luxury (five-star) segment. The main growth corridors are Ubud and Canggu, followed by Jimbaran, Uluwatu and Nusa Penida." },
        { h: "Horwath HTL: pipeline and branded residences" },
        { ul: [
          "The active pipeline covers 5,641 rooms in 45 hotels, mostly in Canggu, Jimbaran/Uluwatu and Ubud.",
          "Jimbaran and Uluwatu posted the highest average daily rate (ADR), at Rp4.8 million a night.",
          "Nusa Dua posted the highest occupancy, 79.2%, driven by MICE and leisure demand.",
          "More than 70 hospitality-managed residential projects are on sale, and the share of freehold offerings rose from 12% to 23%."
        ] },
        { h: "What it means for land owners and investors" },
        { p: "High room rates in Jimbaran–Uluwatu explain why tourism-zoned, ocean-view land on the Bukit remains in demand from resort and villa developers." },
        { note: "Summary of third-party research, not investment advice." }
      ] },
    ru: { tag: "Гостиничный рынок", title: "Люксовых отелей всё больше: самые высокие тарифы на Бали — в Джимбаране и Улувату",
      summary: "Colliers ожидает около 1700 новых люксовых номеров до 2029 года. По данным Horwath HTL, средний тариф в Джимбаране–Улувату — 4,8 млн рупий за ночь.",
      body: [
        { p: "Два исследования этого года показывают, куда движется гостиничное строительство на Бали." },
        { h: "Colliers: 1700 новых люксовых номеров" },
        { p: "По оценке Colliers, со второго полугодия 2026 до 2029 года на рынок выйдет около 1700 новых номеров — все в сегменте люкс (5 звёзд). Главные зоны роста — Убуд и Чангу, затем Джимбаран, Улувату и Нуса-Пенида." },
        { h: "Horwath HTL: стройки и брендированные резиденции" },
        { ul: [
          "В активной разработке — 5641 номер в 45 отелях, в основном в Чангу, Джимбаране/Улувату и Убуде.",
          "Самый высокий средний тариф (ADR) — в Джимбаране и Улувату: 4,8 млн рупий за ночь.",
          "Самая высокая загрузка — в Нуса-Дуа: 79,2% благодаря деловому и курортному спросу.",
          "В продаже более 70 жилых проектов под управлением гостиничных операторов; доля предложений во freehold выросла с 12% до 23%."
        ] },
        { h: "Что это значит для владельцев и инвесторов" },
        { p: "Высокие тарифы в Джимбаране–Улувату объясняют, почему участки с видом на океан в туристической зоне Букита по‑прежнему востребованы у девелоперов курортов и вилл." },
        { note: "Обзор сторонних исследований, не инвестиционная рекомендация." }
      ] }
  },
  {
    slug: "raffles-residences-jimbaran",
    date: "2026-11-04",
    ig: {"stat":"5,3 ha","statL":"lahan tepi laut Raffles Residences, Jimbaran","h":"28 hunian mewah bermerek Raffles di Jimbaran","pts":["Dikembangkan Accor & Kajima Development","Dikelola Raffles Hotels & Resorts (grup Accor)","Dibuka bertahap mulai kuartal II 2026"],"arti":"Branded residences menandakan Jimbaran & Bukit barat masuk radar investor kelas atas."},
    sources: [{ t: "HOTELS Magazine – Raffles Residences Bali set to open in 2026 (4 Des 2025)", u: "https://hotelsmag.com/news/raffles-residences-bali/" }],
    id: { tag: "Developer", title: "Raffles Residences Bali: 28 hunian mewah di lahan 5,3 hektare Jimbaran",
      summary: "Accor dan Kajima menghadirkan branded residences di samping Raffles Bali, dibuka bertahap mulai kuartal II 2026.",
      body: [
        { p: "Accor dan Kajima Development mengumumkan Raffles Residences Bali, proyek 28 hunian mewah di atas lahan tepi laut seluas 5,3 hektare di Jimbaran, bersebelahan dengan resort Raffles Bali." },
        { ul: [
          "Pengembang: PT Jimbaran Greenhill bersama PT Jimbaran Hijau.",
          "Pengelola: Raffles Hotels & Resorts, bagian dari grup Accor.",
          "Jadwal: dibuka mulai kuartal II 2026 secara bertahap."
        ] },
        { h: "Tren branded residences" },
        { p: "Hunian bermerek yang dikelola operator hotel internasional makin banyak di Bali. Pembeli mendapat standar layanan hotel, sementara pemilik lahan di sekitarnya mendapat sinyal bahwa kawasan Jimbaran Hijau dan Bukit bagian barat masuk radar investor kelas atas." },
        { note: "Ringkasan berita. Informasi harga tidak disebutkan oleh sumber." }
      ] },
    en: { tag: "Developers", title: "Raffles Residences Bali: 28 luxury homes on a 5.3-hectare Jimbaran estate",
      summary: "Accor and Kajima are bringing branded residences next to Raffles Bali, opening in phases from Q2 2026.",
      body: [
        { p: "Accor and Kajima Development announced Raffles Residences Bali, 28 luxury homes on a 5.3-hectare oceanfront estate in Jimbaran, next to the Raffles Bali resort." },
        { ul: [
          "Developers: PT Jimbaran Greenhill with PT Jimbaran Hijau.",
          "Manager: Raffles Hotels & Resorts, part of Accor.",
          "Timing: opening in phases from Q2 2026."
        ] },
        { h: "The branded-residence trend" },
        { p: "Branded homes managed by international hotel operators are increasingly common in Bali. Buyers get hotel-standard services, and nearby land owners get a signal that the Jimbaran Hijau area and the western Bukit are on high-end investors' radar." },
        { note: "News summary. The source does not mention prices." }
      ] },
    ru: { tag: "Девелоперы", title: "Raffles Residences Bali: 28 элитных домов на участке 5,3 га в Джимбаране",
      summary: "Accor и Kajima строят брендированные резиденции рядом с Raffles Bali; открытие поэтапно со II квартала 2026 года.",
      body: [
        { p: "Accor и Kajima Development объявили о проекте Raffles Residences Bali — 28 элитных домов на участке 5,3 га у океана в Джимбаране, рядом с курортом Raffles Bali." },
        { ul: [
          "Девелоперы: PT Jimbaran Greenhill совместно с PT Jimbaran Hijau.",
          "Управление: Raffles Hotels & Resorts (группа Accor).",
          "Сроки: поэтапное открытие со II квартала 2026 года."
        ] },
        { h: "Тренд на брендированные резиденции" },
        { p: "Брендированных домов под управлением международных гостиничных операторов на Бали становится больше. Покупатели получают гостиничный сервис, а владельцы соседней земли — сигнал, что район Jimbaran Hijau и западный Букит интересны состоятельным инвесторам." },
        { note: "Обзор новостей. Цены в источнике не указаны." }
      ] }
  },
  {
    slug: "rejuvenasi-nusa-dua-itdc",
    date: "2026-11-04",
    sources: [{ t: "ITDC – Kick-off proyek rejuvenasi The Nusa Dua (28 Jan 2026)", u: "https://www.itdc.co.id/press-release/setelah-52-tahun-the-nusa-dua-hadirkan-wajah-baru-itdc-melaksanakan-kick-off-proyek-rejuvenasi-the-nusa-dua-20260128131655" }],
    id: { tag: "Infrastruktur", title: "The Nusa Dua diremajakan: proyek tiga tahun ITDC 2026–2028",
      summary: "Transformasi terbesar kawasan Nusa Dua sejak 1973: jalan, penerangan, akses Peninsula Island, dan pulau wellness baru.",
      body: [
        { p: "ITDC, pengelola kawasan The Nusa Dua, memulai proyek peremajaan pada 28 Januari 2026. ITDC menyebutnya transformasi terbesar sejak kawasan ini mulai dikembangkan pada 1973." },
        { h: "Lingkup pekerjaan" },
        { ul: [
          "Pelapisan ulang jalan sepanjang 3,7 km dan penerangan baru di 7,5 km jalur pejalan kaki.",
          "Penataan akses ke Peninsula Island, termasuk panggung acara, akses ke Water Blow, dan area pernikahan.",
          "Pulau Nusa Dharma diubah menjadi pulau wellness dengan fasilitas yoga, meditasi, dan kebugaran.",
          "Fasilitas pengolahan sampah (TPS3R) hingga 5.000 m²."
        ] },
        { p: "Proyek dikerjakan bertahap selama tiga tahun, 2026–2028." },
        { h: "Dampak ke sekitar" },
        { p: "Nusa Dua sudah mencatat okupansi hotel tertinggi di Bali. Peremajaan kawasan ini dapat memperkuat daya tarik Kuta Selatan bagian timur, termasuk Benoa, Sawangan, dan area penyangga di sekitarnya." },
        { note: "Ringkasan siaran pers. Nilai anggaran tidak disebutkan." }
      ] },
    en: { tag: "Infrastructure", title: "The Nusa Dua gets a makeover: ITDC's three-year project, 2026–2028",
      summary: "The biggest transformation of Nusa Dua since 1973: roads, lighting, Peninsula Island access and a new wellness island.",
      body: [
        { p: "ITDC, which manages The Nusa Dua resort area, kicked off a rejuvenation project on 28 January 2026, calling it the biggest transformation since development began in 1973." },
        { h: "Scope" },
        { ul: [
          "Resurfacing 3.7 km of roads and new lighting along 7.5 km of walkways.",
          "Reorganised access to Peninsula Island, including an event stage, access to Water Blow and a wedding area.",
          "Nusa Dharma island turned into a wellness island with yoga, meditation and fitness facilities.",
          "A waste-processing facility (TPS3R) of up to 5,000 m²."
        ] },
        { p: "The project runs in phases over three years, 2026–2028." },
        { h: "Impact on the surrounding area" },
        { p: "Nusa Dua already has Bali's highest hotel occupancy. The rejuvenation could strengthen the appeal of eastern South Kuta, including Benoa, Sawangan and nearby areas." },
        { note: "Press release summary. No budget was disclosed." }
      ] },
    ru: { tag: "Инфраструктура", title: "Обновление The Nusa Dua: трёхлетний проект ITDC на 2026–2028 годы",
      summary: "Крупнейшая трансформация Нуса-Дуа с 1973 года: дороги, освещение, доступ к Peninsula Island и новый велнес-остров.",
      body: [
        { p: "ITDC, управляющая курортной зоной The Nusa Dua, 28 января 2026 года начала проект обновления — крупнейшую трансформацию с начала освоения района в 1973 году." },
        { h: "Что входит в проект" },
        { ul: [
          "Новое покрытие на 3,7 км дорог и освещение вдоль 7,5 км пешеходных дорожек.",
          "Новая организация доступа к Peninsula Island: сцена для мероприятий, подход к Water Blow, свадебная площадка.",
          "Остров Нуса-Дхарма станет велнес-островом с площадками для йоги, медитации и фитнеса.",
          "Станция переработки отходов (TPS3R) площадью до 5000 м²."
        ] },
        { p: "Работы идут поэтапно три года — с 2026 по 2028." },
        { h: "Влияние на окрестности" },
        { p: "У Нуса-Дуа и так самая высокая загрузка отелей на Бали. Обновление может усилить привлекательность восточной части Южной Куты, включая Беноа, Саванган и соседние районы." },
        { note: "Обзор пресс-релиза. Бюджет не раскрыт." }
      ] }
  },
  {
    slug: "penertiban-villa-ilegal-wna-2026",
    date: "2026-11-04",
    sources: [
      { t: "Lentera Esai – 12 WNA dideportasi dari Bali, 7 terlibat pemasaran vila ilegal (30 Okt 2026)", u: "https://lenteraesai.id/2026/10/30/12-wna-dideportasi-dari-bali-7-terlibat-pemasaran-vila-ilegal/" },
      { t: "NusaBali – Satpol PP Badung stop operasional vila di Desa Kutuh (27 Agu 2025)", u: "https://www.nusabali.com/berita/200063/satpol-pp-badung-stop-operasional-vila-di-desa-kutuh" }
    ],
    id: { tag: "Regulasi", title: "Penertiban villa ilegal berlanjut: 7 WNA dideportasi karena memasarkan villa dan wisata",
      summary: "Imigrasi Ngurah Rai mendeportasi 12 WNA pada Oktober 2026. Sebelumnya, villa milik WNA di Kutuh dihentikan karena tidak punya PBG dan SLF.",
      body: [
        { p: "Kantor Imigrasi Ngurah Rai mendeportasi 12 warga negara asing pada 13–23 Oktober 2026 setelah patroli di wilayah Badung. Tujuh di antaranya menyalahgunakan izin tinggal untuk memasarkan wisata dan akomodasi, termasuk sewa villa lewat situs web, media sosial, dan Telegram. Lima lainnya melebihi masa izin tinggal (overstay)." },
        { h: "Pelajaran dari kasus Kutuh" },
        { p: "Pada Agustus 2025, Satpol PP Badung menghentikan operasional sebuah villa milik WNA di Jalan Karang Pandawa, Desa Kutuh, dengan sembilan kamar. Villa itu tidak memiliki Persetujuan Bangunan Gedung (PBG) dan Sertifikat Laik Fungsi (SLF). Petugas menegaskan bahwa pendaftaran perusahaan PMA tidak otomatis memberi izin untuk mengoperasikan villa." },
        { h: "Yang perlu diperhatikan investor" },
        { ul: [
          "Pastikan villa yang dibeli atau dibangun memiliki PBG, SLF, dan izin usaha akomodasi yang sesuai.",
          "Pemasaran dan pengelolaan villa harus dilakukan oleh pihak dengan izin kerja atau usaha yang benar.",
          "Bekerjalah dengan agen dan notaris/PPAT lokal yang terdaftar."
        ] },
        { note: "Ringkasan berita, bukan nasihat hukum. Konsultasikan dengan notaris/PPAT dan konsultan perizinan." }
      ] },
    en: { tag: "Regulation", title: "Crackdown on illegal villas continues: 7 foreigners deported for marketing villas and tours",
      summary: "Ngurah Rai Immigration deported 12 foreigners in October 2026. Earlier, a foreign-owned villa in Kutuh was shut for lacking PBG and SLF permits.",
      body: [
        { p: "The Ngurah Rai Immigration Office deported 12 foreign nationals between 13 and 23 October 2026 after patrols in Badung. Seven had misused their stay permits to market tours and accommodation, including villa rentals via websites, social media and Telegram. Five had overstayed." },
        { h: "Lessons from the Kutuh case" },
        { p: "In August 2025, Badung's public order agency (Satpol PP) stopped a nine-room foreign-owned villa on Jalan Karang Pandawa, Kutuh, from operating. It had no building approval (PBG) or certificate of fitness for use (SLF). Officials stressed that registering a foreign-owned company (PT PMA) does not automatically permit operating a villa." },
        { h: "What investors should watch" },
        { ul: [
          "Make sure any villa you buy or build has a PBG, an SLF and the right accommodation business licence.",
          "Villa marketing and management must be done by parties with the correct work or business permits.",
          "Work with registered local agents and notaries/PPAT."
        ] },
        { note: "News summary, not legal advice. Consult a notary/PPAT and a licensing consultant." }
      ] },
    ru: { tag: "Законы", title: "Проверки нелегальных вилл продолжаются: 7 иностранцев депортированы за продвижение вилл и туров",
      summary: "Иммиграционная служба Нгурах-Рай в октябре 2026 года депортировала 12 иностранцев. Ранее виллу иностранца в Кутухе закрыли из‑за отсутствия разрешений PBG и SLF.",
      body: [
        { p: "Иммиграционная служба Нгурах-Рай с 13 по 23 октября 2026 года депортировала 12 иностранцев после проверок в Бадунге. Семеро использовали визы не по назначению — продвигали туры и жильё, в том числе аренду вилл через сайты, соцсети и Telegram. Ещё пятеро превысили срок пребывания." },
        { h: "Урок из случая в Кутухе" },
        { p: "В августе 2025 года служба общественного порядка Бадунга (Satpol PP) остановила работу виллы на девять номеров, принадлежащей иностранцу, на Jalan Karang Pandawa в Кутухе. У неё не было разрешения на строительство (PBG) и сертификата пригодности (SLF). Чиновники подчеркнули: регистрация компании PT PMA не даёт автоматического права сдавать виллу." },
        { h: "На что обратить внимание инвестору" },
        { ul: [
          "У виллы, которую вы покупаете или строите, должны быть PBG, SLF и лицензия на гостиничный бизнес.",
          "Продвижением и управлением виллой должны заниматься лица с правильными разрешениями на работу или бизнес.",
          "Работайте с зарегистрированными местными агентами и нотариусами/PPAT."
        ] },
        { note: "Обзор новостей, не юридическая консультация. Обратитесь к нотариусу/PPAT и консультанту по лицензированию." }
      ] }
  }
];

module.exports = { NEWS };
