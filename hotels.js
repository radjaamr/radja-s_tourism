// Tarif dan batas tamu pada formulir merupakan parameter simulasi per kamar.
window.HOTELS = (() => {
  function room(name, rate, capacity = 2) {
    return { name, rate, capacity };
  }

  function photo(id, filename, title, author, licenseCode, version) {
    const license = "CC " + licenseCode.toUpperCase() + " " + version;
    return {
      image: "assets/images/hotel-" + id + ".webp",
      credit: {
        title,
        author,
        license,
        source:
          "https://commons.wikimedia.org/wiki/File:" +
          encodeURIComponent(filename.replaceAll(" ", "_")),
        licenseUrl:
          "https://creativecommons.org/licenses/" +
          licenseCode +
          "/" +
          version +
          "/",
      },
    };
  }

  return [
    {
      id: "monopoli",
      region: "sumbar",
      name: "Monopoli Hotel Bukittinggi",
      city: "Bukittinggi",
      address:
        "Jl. Laras Datuk Bandaro, Bukit Cangang Kayu Ramang, Guguk Panjang, Bukittinggi, Sumatera Barat.",
      description:
        "Dari hotel di sisi Istana Tri Arga ini, pengunjung bisa berjalan kaki ke Jam Gadang dan melanjutkan ke Pasar Atas untuk mencicipi masakan Minangkabau.",
      features: [
        "Wi-Fi",
        "Kolam renang luar ruang",
        "Restoran",
        "Layanan kamar 24 jam",
        "Parkir",
        "Akses kursi roda",
      ],
      rooms: [
        room("Superior King", 500000),
        room("Deluxe Mountain View King", 750000),
      ],
      checkin: "14.00 WIB",
      checkout: "12.00 WIB",
      url: "https://monopoli-hotel.com/",
      hoursSource:
        "https://www.traveloka.com/id-id/hotel/indonesia/monopoli-hotel-bukittinggi-9000002763297",
      ...photo(
        "monopoli",
        "Hotel Monopoli, Bukittinggi , 2 Mei 2026.jpg",
        "Pintu masuk Hotel Monopoli di Bukittinggi",
        "Tri Wahyuni Oktanita",
        "by-sa",
        "4.0",
      ),
    },
    {
      id: "mercure-padang",
      region: "sumbar",
      name: "Mercure Padang",
      city: "Padang",
      address: "Jl. Purus IV No. 8, Kota Padang, Sumatera Barat 25115.",
      description:
        "Bermalam di kawasan Purus memudahkan wisatawan berjalan ke Pantai Padang. Pilihan kamar Deluxe menghadap laut.",
      features: [
        "Wi-Fi",
        "Kolam renang",
        "Pusat kebugaran",
        "Restoran",
        "Bar kolam renang",
        "Fasilitas kopi dan teh",
      ],
      rooms: [
        room("Superior King", 680000),
        room("Deluxe King Pemandangan Laut", 850000),
      ],
      checkin: "14.00 WIB",
      checkout: "12.00 WIB",
      url: "https://all.accor.com/hotel/7854/index.id.shtml",
      ...photo(
        "mercure-padang",
        "Hotel Mercure Padang.jpg",
        "Gedung Mercure Padang pada malam hari",
        "Ikhvan",
        "by",
        "2.0",
      ),
    },
    {
      id: "phoenix",
      region: "jogja",
      name: "The Phoenix Hotel Yogyakarta",
      city: "Yogyakarta",
      address:
        "Jl. Jenderal Sudirman No. 9, Kota Yogyakarta, D.I. Yogyakarta 55233.",
      description:
        "Hotel bersejarah di dekat Tugu Yogyakarta ini memiliki kamar berbalkon, restoran Paprika, dan kolam renang di halaman dalam.",
      features: [
        "Wi-Fi",
        "Kolam renang",
        "Pusat kebugaran",
        "Restoran Paprika",
        "Spa",
        "Balkon pada tipe kamar pilihan",
      ],
      rooms: [
        room("Superior Queen dengan Balkon", 1050000),
        room("Deluxe King Pemandangan Kolam", 1280000, 3),
      ],
      checkin: "14.00 WIB",
      checkout: "12.00 WIB",
      url: "https://all.accor.com/hotel/5451/index.id.shtml",
      ...photo(
        "phoenix",
        "Yogyakarta Java238.jpg",
        "Detail hiasan interior di The Phoenix Hotel",
        "Arabsalam",
        "by-sa",
        "4.0",
      ),
    },
    {
      id: "melia",
      region: "jogja",
      name: "Meliá Purosani Yogyakarta",
      city: "Yogyakarta",
      address:
        "Jl. Mayor Suryotomo No. 31, Ngupasan, Gondomanan, Kota Yogyakarta, D.I. Yogyakarta 55122.",
      description:
        "Taman tropis dan kolam di tengah kompleks memberi ruang untuk beristirahat setelah menjelajah kawasan Malioboro dan Pasar Beringharjo.",
      features: [
        "Wi-Fi",
        "Kolam renang luar ruang",
        "Pusat kebugaran",
        "Spa",
        "Restoran",
        "Taman tropis",
      ],
      rooms: [room("Deluxe Room", 950000), room("Premium Room", 1200000)],
      checkin: "14.00 WIB",
      checkout: "12.00 WIB",
      url: "https://www.melia.com/en/hotels/indonesia/yogyakarta/melia-purosani-yogyakarta",
      ...photo(
        "melia",
        "Melià Purosani Hotel Yogyakarta (45912078695).jpg",
        "Gazebo di halaman Meliá Purosani Yogyakarta",
        "Jorge Franganillo",
        "by",
        "2.0",
      ),
    },
    {
      id: "bali-beach",
      region: "bali",
      name: "Bali Beach Hotel",
      city: "Sanur, Denpasar",
      address:
        "Jl. Hang Tuah, Sanur Kaja, Denpasar Selatan, Kota Denpasar, Bali 80227.",
      description:
        "Hotel The Heritage Collection ini berada di pesisir Sanur. Kamar Deluxe memiliki balkon yang menghadap laut.",
      features: [
        "Wi-Fi",
        "Balkon",
        "Restoran Roso",
        "Klub anak",
        "TV pintar",
        "Brankas kamar",
      ],
      rooms: [room("Deluxe Room", 2000000), room("Executive Room", 2650000)],
      checkin: "15.00 WITA",
      checkout: "12.00 WITA",
      url: "https://balibeachsanur.com/hotel-information/",
      hoursSource:
        "https://luxuryescapes.com/ph/en-US/offer/bali-beach-hotel-the-heritage-collection-indonesia-asia/006RF00000eE7x3YAC",
      ...photo(
        "bali-beach",
        "Bali Beach Hotel, Sanur.jpg",
        "Gedung Bali Beach Hotel dari sisi barat kawasan Sanur",
        "Sam Wilson",
        "by-sa",
        "2.0",
      ),
    },
    {
      id: "grand-hyatt",
      region: "bali",
      name: "Grand Hyatt Bali",
      city: "Nusa Dua, Badung",
      address:
        "Kawasan Wisata Nusa Dua ITDC, Nusa Dua, Kabupaten Badung, Bali 80363.",
      description:
        "Resor di kawasan Nusa Dua dengan taman, kolam renang, dan kamar berbalkon. Wisatawan yang ingin menjelajah Bedugul perlu merencanakan perjalanan darat tersendiri.",
      features: [
        "Wi-Fi",
        "Kolam renang",
        "Pusat kebugaran",
        "Spa",
        "Balkon",
        "Restoran",
      ],
      rooms: [
        room("1 King Bed", 2200000),
        room("2 Twin Beds Club Access", 3200000),
      ],
      checkin: "15.00 WITA",
      checkout: "12.00 WITA",
      url: "https://www.hyatt.com/grand-hyatt/en-US/balgh-grand-hyatt-bali",
      ...photo(
        "grand-hyatt",
        "Hyatt hotel Bali Nusa dua.jpg",
        "Taman dan kolam teratai Grand Hyatt Bali di Nusa Dua",
        "Lasthib",
        "by-sa",
        "3.0",
      ),
    },
    {
      id: "toraja",
      region: "sulsel",
      name: "Toraja Heritage Hotel",
      city: "Kesu, Toraja Utara",
      address:
        "Karassik, Kecamatan Kesu, Kabupaten Toraja Utara, Sulawesi Selatan 91834.",
      description:
        "Di dataran tinggi Toraja Utara, kamar Superior dan Deluxe menempati bangunan bergaya tongkonan. Hotel ini sesuai untuk menjelajah kawasan Kesu.",
      features: [
        "Kolam renang luar ruang",
        "Restoran",
        "Spa",
        "Biliar",
        "Bar",
        "Ruang pertemuan",
      ],
      rooms: [room("Standard Room", 650000), room("Deluxe Room", 900000)],
      checkin: "14.00–23.59 WITA",
      checkout: "12.00 WITA",
      url: "https://torajaheritagehotel.id/rooms/",
      ...photo(
        "toraja",
        "Toraja Heritage Hotel (50459728033).jpg",
        "Bangunan Toraja Heritage Hotel di Toraja Utara",
        "Jorge Franganillo",
        "by",
        "2.0",
      ),
    },
    {
      id: "swiss-belhotel",
      region: "sulsel",
      name: "Swiss-Belhotel Waterfront Makassar",
      city: "Makassar",
      address:
        "Jl. Ujung Pandang No. 8, Kota Makassar, Sulawesi Selatan 90111.",
      description:
        "Hotel pesisir ini memudahkan kunjungan ke Fort Rotterdam dan kawasan Pantai Losari. Tersedia pilihan kamar yang menghadap kota atau laut.",
      features: [
        "Kolam renang",
        "Restoran Swiss-Café",
        "Gravity Sky Lounge",
        "Ruang pertemuan",
        "Layanan kamar",
      ],
      rooms: [
        room("Deluxe City View", 720000),
        room("Deluxe Sea View", 900000),
      ],
      checkin: "14.00 WITA",
      checkout: "12.00 WITA",
      url: "https://www.swiss-belhotel.com/hotels/swiss-belhotel-makassar",
      ...photo(
        "swiss-belhotel",
        "Pemandangan pantai Losari, Makassar Di minggu pagi di hari kartini, 21 april 2019 , dari teras Swissbel Hotel.jpg",
        "Pemandangan Pantai Losari dari teras Swiss-Belhotel Makassar",
        "Ahmad Risaldy",
        "by-sa",
        "4.0",
      ),
    },
  ];
})();
