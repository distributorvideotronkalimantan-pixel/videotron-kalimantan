export interface ProductItem {
  id: string;
  name: string;
  category: string;
  pitchRange: string;
  summary: string;
  image: string;
  imageAlt: string;
  brightness: string;
  protection: string;
  refreshRate: string;
  idealFor: string;
  features: string[];
  waMessage: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Outdoor" | "Indoor" | "Event & Stage" | "Instalasi";
  location: string;
  province: string;
  size: string;
  pixelPitch: string;
  image: string;
  imageAlt: string;
  description: string;
}

export interface WilayahItem {
  slug: string;
  type: "province" | "city";
  name: string;
  shortName: string;
  provinceName: string;
  provinceSlug?: string;
  capital?: string;
  badge: string;
  cities: string[];
  highlights: string[];
  localIndustries: string[];
  seoTitle: string;
  seoDescription: string;
  heroSummary: string;
  deliveryEstimate: string;
  surveyNote: string;
}

export interface AdvantageItem {
  title: string;
  description: string;
  iconName:
    | "shield"
    | "cpu"
    | "ruler"
    | "mapPin"
    | "badgeCheck"
    | "sparkles";
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "outdoor",
    name: "Videotron Outdoor",
    category: "Billboard & Fasad",
    pitchRange: "P4 • P5 • P6 • P8 • P10",
    summary:
      "Layar LED tahan hujan, panas terik, dan debu tropis Kalimantan dengan tingkat kecerahan tinggi yang tetap tajam di siang hari.",
    image: "/images/gallery-outdoor-billboard.jpg",
    imageAlt:
      "Ilustrasi dummy Videotron Outdoor lengkung pada fasad gedung komersial modern",
    brightness: "6.000 – 8.000 Nits",
    protection: "IP65 Waterproof",
    refreshRate: "3.840 Hz – 7.680 Hz",
    idealFor: "Jalan protokol, billboard, fasad gedung, gerbang kota & tambang",
    features: [
      "Cabinet anti-karat & tahan cuaca ekstrem",
      "Sensor auto-brightness hemat listrik",
      "Konstruksi tiang monopole/rangka baja SNI",
      "Kontrol jarak jauh via Cloud / CMS",
    ],
    waMessage:
      "Halo Distributor Videotron Kalimantan, saya tertarik dengan Videotron Outdoor (P4–P10). Boleh minta rekomendasi ukuran dan estimasi harga?",
  },
  {
    id: "indoor",
    name: "Videotron Indoor",
    category: "Ballroom & Ruang Rapat",
    pitchRange: "P1.2 • P1.5 • P1.8 • P2.5 • P3",
    summary:
      "Resolusi ultra-tajam tanpa bezel untuk jarak pandang dekat, ideal bagi presentasi instansi, hotel, rumah ibadah, dan command center.",
    image: "/images/gallery-indoor-ballroom.jpg",
    imageAlt:
      "Ilustrasi dummy Videotron Indoor di ballroom hotel dan auditorium instansi",
    brightness: "600 – 1.200 Nits",
    protection: "IP30 Seamless Front Service",
    refreshRate: "3.840 Hz Anti-Flicker",
    idealFor: "Ballroom hotel, aula pemda, gereja/masjid, command center & lobi",
    features: [
      "Sambungan seamless tanpa garis hitam",
      "Akurasi warna tinggi & nyaman di mata",
      "Perawatan mudah sistem magnetik depan",
      "Mendukung HDMI, SDI, dan multi-window",
    ],
    waMessage:
      "Halo Distributor Videotron Kalimantan, saya ingin konsultasi Videotron Indoor (P1.2–P3) untuk aula/ruang rapat. Mohon info harga.",
  },
  {
    id: "event",
    name: "Videotron Event & Stage",
    category: "Rental & Mobile LED",
    pitchRange: "P2.6 • P2.9 • P3.9",
    summary:
      "Panel die-cast aluminium ringan dengan sistem quick-lock yang cepat dibongkar pasang untuk kebutuhan konser, pameran, dan roadshow.",
    image: "/images/gallery-event-stage.jpg",
    imageAlt:
      "Ilustrasi dummy Videotron Event dan panggung konser modern dengan tata cahaya",
    brightness: "1.000 – 4.500 Nits",
    protection: "Indoor / IP65 Outdoor",
    refreshRate: "7.680 Hz Camera-Ready",
    idealFor: "EO, konser, festival daerah, pameran BUMN, & mobile LED truck",
    features: [
      "Desain slim & ultra-ringan mudah dibawa",
      "Aman untuk sorot kamera live broadcast",
      "Mendukung instalasi lengkung (concave/convex)",
      "Sudah termasuk flight case & video processor",
    ],
    waMessage:
      "Halo Distributor Videotron Kalimantan, saya tertarik dengan Videotron Event & Stage (P2.6–P3.9). Bisa kirimkan katalog & pricelist?",
  },
  {
    id: "custom",
    name: "Videotron Custom 3D & Totem",
    category: "Retail & Landmark",
    pitchRange: "P1.8 • P2.5 • P4 Custom",
    summary:
      "Solusi layar LED melengkung, sudut 3D anamorphic, fascia mall, hingga digital standing totem untuk meningkatkan daya tarik brand modern.",
    image: "/images/gallery-mall-totem.jpg",
    imageAlt:
      "Ilustrasi dummy Digital Totem dan Videotron fascia LED di atrium pusat perbelanjaan",
    brightness: "800 – 6.500 Nits",
    protection: "Indoor / Semi-Outdoor / IP65",
    refreshRate: "3.840 Hz High Contrast",
    idealFor: "Mall, bandara, showroom otomotif, rumah sakit & ikon kota/IKN",
    features: [
      "Bentuk fleksibel: L-shape 3D, silinder, pita LED",
      "Plug & play untuk pemutaran iklan terjadwal",
      "Finishing casing elegan sesuai interior brand",
      "Integrasi CMS terpusat banyak cabang",
    ],
    waMessage:
      "Halo Distributor Videotron Kalimantan, saya ingin tanya pembuatan Videotron Custom / Digital Totem. Mohon bantuannya untuk estimasi biaya.",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Billboard Videotron Pylon Boulevard",
    category: "Outdoor",
    location: "Balikpapan (Dummy)",
    province: "Kalimantan Timur",
    size: "4m × 8m",
    pixelPitch: "P5 Outdoor IP65",
    image: "/images/hero-videotron.jpg",
    imageAlt:
      "Foto dummy billboard videotron outdoor pylon besar di boulevard kota malam hari",
    description:
      "Konsep pemasangan videotron tiang tunggal (monopole) di jalur protokol dengan kecerahan tinggi dan perlindungan petir terintegrasi.",
  },
  {
    id: "gal-2",
    title: "Videotron Lengkung Fasad Gedung",
    category: "Outdoor",
    location: "Samarinda (Dummy)",
    province: "Kalimantan Timur",
    size: "6m × 10m (Curved)",
    pixelPitch: "P4 Outdoor",
    image: "/images/gallery-outdoor-billboard.jpg",
    imageAlt:
      "Foto dummy videotron lengkung pada fasad gedung komersial kaca saat golden hour",
    description:
      "Layar LED melengkung sudut bangunan yang mampu menampilkan visual 3D anamorphic untuk memperkuat visibilitas kawasan komersial.",
  },
  {
    id: "gal-3",
    title: "Video Wall Ballroom & Auditorium",
    category: "Indoor",
    location: "Banjarmasin (Dummy)",
    province: "Kalimantan Selatan",
    size: "3m × 6m",
    pixelPitch: "P1.86 Indoor",
    image: "/images/gallery-indoor-ballroom.jpg",
    imageAlt:
      "Foto dummy videotron indoor seamless di dalam ballroom hotel dan auditorium modern",
    description:
      "Layar LED seamless fine-pitch untuk konferensi, rapat paripurna, pelantikan, dan acara korporat dengan tampilan super jernih.",
  },
  {
    id: "gal-4",
    title: "Backdrop LED Panggung Konser & Expo",
    category: "Event & Stage",
    location: "Pontianak (Dummy)",
    province: "Kalimantan Barat",
    size: "4m × 12m (Modular)",
    pixelPitch: "P2.97 Stage",
    image: "/images/gallery-event-stage.jpg",
    imageAlt:
      "Foto dummy videotron panggung konser dan pameran korporat dengan sayap LED samping",
    description:
      "Konfigurasi backdrop utama dan sayap LED samping dengan refresh rate 7.680 Hz agar bebas flicker saat siaran langsung maupun fotografi.",
  },
  {
    id: "gal-5",
    title: "Digital Totem & Fascia Atrium Mall",
    category: "Indoor",
    location: "Palangka Raya (Dummy)",
    province: "Kalimantan Tengah",
    size: "Custom Multi-Screen",
    pixelPitch: "P2.5 Indoor",
    image: "/images/gallery-mall-totem.jpg",
    imageAlt:
      "Foto dummy digital totem LED dan layar fascia melengkung di atrium pusat perbelanjaan",
    description:
      "Integrasi layar digital totem interaktif dan LED pita mezzanine untuk promosi tenant, informasi layanan, dan branding modern.",
  },
  {
    id: "gal-6",
    title: "Perakitan & Kalibrasi Tim Teknisi",
    category: "Instalasi",
    location: "Tarakan (Dummy)",
    province: "Kalimantan Utara",
    size: "QC & Factory Test",
    pixelPitch: "Semua Tipe Modul",
    image: "/images/gallery-installation.jpg",
    imageAlt:
      "Foto dummy teknisi LED berseragam keselamatan merakit dan mengkalibrasi panel videotron",
    description:
      "Tahap perakitan rangka baja galvanis, pengujian aging test 72 jam, serta kalibrasi warna oleh teknisi berpengalaman sebelum serah terima.",
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    title: "Konstruksi Baja Standar SNI",
    description:
      "Perhitungan struktur tiang dan rangka mempertimbangkan beban angin, korosi udara pesisir, dan curah hujan khas Kalimantan.",
    iconName: "shield",
  },
  {
    title: "Modul & IC Driver Original",
    description:
      "Menggunakan komponen LED berkualitas tinggi (high refresh rate & color uniformity) agar layar awet menyala 24 jam nonstop.",
    iconName: "cpu",
  },
  {
    title: "Gratis Konsultasi & Desain 3D",
    description:
      "Dapatkan simulasi penempatan, rekomendasi pixel pitch sesuai jarak pandang, serta estimasi RAB transparan sebelum pengerjaan.",
    iconName: "ruler",
  },
  {
    title: "Jangkauan Seluruh Kalimantan",
    description:
      "Melayani pengiriman, fabrikasi rangka, hingga instalasi di Kaltim, IKN Nusantara, Kalsel, Kalbar, Kalteng, dan Kaltara.",
    iconName: "mapPin",
  },
  {
    title: "Garansi Resmi & Sparepart Ready",
    description:
      "Jaminan garansi hingga 3 tahun (modul, power supply, controller) dilengkapi ketersediaan suku cadang serta panduan operator.",
    iconName: "badgeCheck",
  },
  {
    title: "Harga Langsung Distributor",
    description:
      "Skema pengadaan efisien tanpa perantara panjang, mendukung kebutuhan proyek swasta, BUMN, tender LPSE/e-Katalog, maupun instansi.",
    iconName: "sparkles",
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    title: "Konsultasi via WhatsApp",
    description:
      "Sampaikan lokasi kota di Kalimantan, jenis Indoor/Outdoor, serta perkiraan ukuran atau kebutuhan acara Anda.",
  },
  {
    step: "02",
    title: "Survey & Desain 3D",
    description:
      "Tim kami membantu memetakan titik pandang terbaik, kebutuhan daya listrik, dan membuatkan mockup visual 3D.",
  },
  {
    step: "03",
    title: "Penawaran RAB Resmi",
    description:
      "Kami kirimkan rincian spesifikasi lengkap, opsi pixel pitch, jadwal pengerjaan, dan penawaran harga transparan.",
  },
  {
    step: "04",
    title: "Fabrikasi & Instalasi",
    description:
      "Pengiriman modul terproteksi aman ke lokasi, perakitan struktur baja SNI, instalasi kabel, dan pengaturan controller.",
  },
  {
    step: "05",
    title: "Uji Coba, Training & Garansi",
    description:
      "Kalibrasi warna final, pelatihan singkat pengoperasian konten untuk tim Anda, dan aktivasi layanan garansi purna jual.",
  },
];

export const PROVINCES: WilayahItem[] = [
  {
    slug: "kalimantan-timur",
    type: "province",
    name: "Kalimantan Timur & IKN Nusantara",
    shortName: "Kaltim & IKN",
    provinceName: "Kalimantan Timur",
    capital: "Samarinda",
    badge: "Cakupan Prioritas",
    cities: [
      "Balikpapan",
      "Samarinda",
      "IKN Nusantara (Penajam Paser Utara)",
      "Bontang",
      "Tenggarong (Kutai Kartanegara)",
      "Sangatta (Kutai Timur)",
      "Berau (Tanjung Redeb)",
      "Tanah Grogot (Paser)",
      "Sendawar (Kutai Barat)",
      "Mahakam Ulu",
    ],
    highlights: [
      "Ideal untuk area tambang, migas, kawasan industri, perhotelan, dan infrastruktur IKN Nusantara.",
      "Pengiriman cepat ke Balikpapan, Samarinda, Bontang, Sangatta, hingga Berau.",
      "Dukungan konstruksi tahan hujan dan panas tinggi untuk billboard jalan protokol.",
    ],
    localIndustries: [
      "Pertambangan & Energi",
      "Instansi Pemerintah & IKN",
      "Hotel & Convention Hall",
      "Mall & Retail Modern",
    ],
    seoTitle:
      "Jasa Pembuatan Videotron Kalimantan Timur & IKN | Balikpapan, Samarinda",
    seoDescription:
      "Distributor dan jasa pembuatan LED Videotron Indoor & Outdoor di Kalimantan Timur: Balikpapan, Samarinda, IKN Nusantara, Bontang, Sangatta, Tenggarong, Berau. Konsultasi WA sekarang!",
    heroSummary:
      "Layanan lengkap pembuatan, penjualan, dan pemasangan LED Videotron bergaransi di seluruh kabupaten/kota Kalimantan Timur termasuk kawasan Ibu Kota Nusantara (IKN).",
    deliveryEstimate: "Siap kirim & instalasi terjadwal ke seluruh Kaltim & IKN",
    surveyNote: "Tersedia konsultasi teknis & survey titik pemasangan di area Kaltim.",
  },
  {
    slug: "kalimantan-selatan",
    type: "province",
    name: "Kalimantan Selatan",
    shortName: "Kalsel",
    provinceName: "Kalimantan Selatan",
    capital: "Banjarbaru",
    badge: "5 Provinsi Kalimantan",
    cities: [
      "Banjarmasin",
      "Banjarbaru",
      "Martapura (Banjar)",
      "Batulicin (Tanah Bumbu)",
      "Pelaihari (Tanah Laut)",
      "Kotabaru",
      "Tanjung (Tabalong)",
      "Rantau (Tapin)",
      "Marabahan (Barito Kuala)",
      "Kandangan (Hulu Sungai Selatan)",
      "Barabai (Hulu Sungai Tengah)",
      "Amuntai (Hulu Sungai Utara)",
      "Paringin (Balangan)",
    ],
    highlights: [
      "Melayani pusat pemerintahan Banjarbaru, niaga Banjarmasin, hingga kawasan industri Batulicin dan Tabalong.",
      "Cocok untuk fasad kantor, gedung serbaguna, rumah ibadah, mall, dan reklame jalan raya.",
      "Paket lengkap modul LED, rangka baja, processor, hingga pelatihan operator lokal.",
    ],
    localIndustries: [
      "Perdagangan & Jasa",
      "Pemerintahan & Pendidikan",
      "Perkebunan & Logistik",
      "Event Organizer & Perhotelan",
    ],
    seoTitle:
      "Jasa Pembuatan Videotron Kalimantan Selatan | Banjarmasin, Banjarbaru",
    seoDescription:
      "Jasa pembuatan dan pasang LED Videotron Indoor & Outdoor di Kalimantan Selatan: Banjarmasin, Banjarbaru, Martapura, Batulicin, Tabalong, Kotabaru. Harga distributor bergaransi.",
    heroSummary:
      "Solusi LED Videotron profesional untuk instansi, perusahaan, dan pelaku usaha di Banjarmasin, Banjarbaru, serta seluruh kabupaten di Kalimantan Selatan.",
    deliveryEstimate: "Pengiriman aman melalui jalur laut & darat ke seluruh Kalsel",
    surveyNote: "Konsultasi jarak pandang, ukuran layar, dan estimasi daya gratis via WA.",
  },
  {
    slug: "kalimantan-barat",
    type: "province",
    name: "Kalimantan Barat",
    shortName: "Kalbar",
    provinceName: "Kalimantan Barat",
    capital: "Pontianak",
    badge: "5 Provinsi Kalimantan",
    cities: [
      "Pontianak",
      "Singkawang",
      "Kubu Raya",
      "Ketapang",
      "Sintang",
      "Sambas",
      "Mempawah",
      "Sanggau",
      "Putussibau (Kapuas Hulu)",
      "Bengkayang",
      "Ngabang (Landak)",
      "Sekadau",
      "Nanga Pinoh (Melawi)",
      "Sukadana (Kayong Utara)",
    ],
    highlights: [
      "Melayani pusat kota Pontianak, kawasan wisata Singkawang, hingga area perkebunan & tambang Ketapang dan Sintang.",
      "Tersedia opsi Videotron Outdoor kecerahan tinggi tahan kelembapan khatulistiwa.",
      "Instalasi rapi oleh teknisi berpengalaman dengan dukungan garansi resmi.",
    ],
    localIndustries: [
      "Pariwisata & Kuliner",
      "Perkebunan Sawit & Smelter",
      "Perbankan & Showroom",
      "Instansi & Kampus",
    ],
    seoTitle:
      "Jasa Pembuatan Videotron Kalimantan Barat | Pontianak, Singkawang, Ketapang",
    seoDescription:
      "Distributor jasa pembuatan & pemasangan LED Videotron di Kalimantan Barat: Pontianak, Singkawang, Kubu Raya, Ketapang, Sintang, Sambas. Hubungi via WhatsApp!",
    heroSummary:
      "Penyedia jasa pembuatan LED Videotron Indoor, Outdoor, Event, dan Digital Totem terpercaya untuk seluruh wilayah Pontianak, Singkawang, dan Kalimantan Barat.",
    deliveryEstimate: "Distribusi kargo berasuransi ke Pontianak & kota sekitar Kalbar",
    surveyNote: "Tersedia panduan teknis lengkap untuk persiapan lokasi sebelum tim tiba.",
  },
  {
    slug: "kalimantan-tengah",
    type: "province",
    name: "Kalimantan Tengah",
    shortName: "Kalteng",
    provinceName: "Kalimantan Tengah",
    capital: "Palangka Raya",
    badge: "5 Provinsi Kalimantan",
    cities: [
      "Palangka Raya",
      "Sampit (Kotawaringin Timur)",
      "Pangkalan Bun (Kotawaringin Barat)",
      "Kuala Kapuas",
      "Muara Teweh (Barito Utara)",
      "Buntok (Barito Selatan)",
      "Kasongan (Katingan)",
      "Pulang Pisau",
      "Kuala Pembuang (Seruyan)",
      "Kuala Kurun (Gunung Mas)",
      "Puruk Cahu (Murung Raya)",
      "Nanga Bulik (Lamandau)",
      "Sukamara",
    ],
    highlights: [
      "Jangkauan luas mulai Palangka Raya, pusat bisnis Sampit, Pangkalan Bun, hingga wilayah Barito dan Murung Raya.",
      "Konstruksi outdoor kokoh dilengkapi proteksi petir dan stabilizer daya opsional.",
      "Cocok untuk aula pemerintah daerah, rumah sakit, perusahaan agribisnis, dan billboard kota.",
    ],
    localIndustries: [
      "Agribisnis & Perkebunan",
      "Pemerintahan Daerah",
      "Kesehatan & Rumah Sakit",
      "Media Reklame & Retail",
    ],
    seoTitle:
      "Jasa Pembuatan Videotron Kalimantan Tengah | Palangka Raya, Sampit",
    seoDescription:
      "Jasa pembuatan dan pasang LED Videotron di Kalimantan Tengah: Palangka Raya, Sampit, Pangkalan Bun, Kapuas, Barito Utara. Spesifikasi SNI & garansi resmi.",
    heroSummary:
      "Hadirkan media informasi dan iklan digital beresolusi tajam di Palangka Raya, Sampit, Pangkalan Bun, serta seluruh kabupaten di Kalimantan Tengah.",
    deliveryEstimate: "Pengiriman terjadwal darat & laut ke seluruh wilayah Kalteng",
    surveyNote: "Kami bantu hitungkan spesifikasi pixel pitch dan konstruksi paling efisien.",
  },
  {
    slug: "kalimantan-utara",
    type: "province",
    name: "Kalimantan Utara",
    shortName: "Kaltara",
    provinceName: "Kalimantan Utara",
    capital: "Tanjung Selor",
    badge: "5 Provinsi Kalimantan",
    cities: [
      "Tarakan",
      "Tanjung Selor (Bulungan)",
      "Nunukan",
      "Malinau",
      "Tana Tidung (Tideng Pale)",
    ],
    highlights: [
      "Fokus layanan cepat ke Pulau Tarakan, pusat pemerintahan Tanjung Selor, Nunukan, Malinau, dan Tana Tidung.",
      "Kabinet anti-korosi ideal untuk iklim pesisir, pelabuhan, bandara, dan area perbatasan.",
      "Paket turnkey dari desain struktur hingga uji nyala dan training penggunaan CMS.",
    ],
    localIndustries: [
      "Pelabuhan & Perbatasan",
      "Energi & Kawasan Industri",
      "Pemerintahan Provinsi & Kabupaten",
      "Perhotelan & Perdagangan",
    ],
    seoTitle:
      "Jasa Pembuatan Videotron Kalimantan Utara | Tarakan, Tanjung Selor",
    seoDescription:
      "Jasa pembuatan dan pemasangan LED Videotron di Kalimantan Utara: Tarakan, Tanjung Selor, Nunukan, Malinau, Tana Tidung. Konsultasi gratis via WhatsApp.",
    heroSummary:
      "Mitra pengadaan dan pemasangan LED Videotron Outdoor & Indoor tahan cuaca pesisir untuk seluruh wilayah Tarakan, Tanjung Selor, dan Kalimantan Utara.",
    deliveryEstimate: "Pengiriman peti kayu aman via kargo laut ke Tarakan & Kaltara",
    surveyNote: "Dilengkapi konsultasi perlindungan korosi pesisir & proteksi tegangan.",
  },
];

export const FEATURED_CITIES: WilayahItem[] = [
  {
    slug: "balikpapan",
    type: "city",
    name: "Balikpapan",
    shortName: "Balikpapan",
    provinceName: "Kalimantan Timur",
    provinceSlug: "kalimantan-timur",
    badge: "Kota Utama",
    cities: ["Balikpapan Kota", "Balikpapan Selatan", "Balikpapan Utara", "Balikpapan Timur", "Balikpapan Barat", "Balikpapan Tengah"],
    highlights: [
      "Titik gerbang utama Kalimantan Timur & IKN Nusantara untuk proyek videotron outdoor & indoor.",
      "Cocok untuk jalan protokol Sudirman, kawasan bandara, hotel bintang, dan perusahaan migas/tambang.",
      "Dukungan konsultasi teknis dan estimasi RAB cepat melalui WhatsApp.",
    ],
    localIndustries: ["Migas & Tambang", "Bandara & Logistik", "Perhotelan", "Pusat Perbelanjaan"],
    seoTitle: "Jasa Pembuatan Videotron Balikpapan | Outdoor, Indoor & Event",
    seoDescription:
      "Jasa pembuatan, jual & pemasangan LED Videotron di Balikpapan dengan konstruksi SNI dan garansi resmi. Melayani seluruh kecamatan di Balikpapan.",
    heroSummary:
      "Layanan spesialis pembuatan & pemasangan Videotron Indoor, Outdoor, dan Digital Totem di Balikpapan dengan kualitas visual tajam dan layanan purna jual terpercaya.",
    deliveryEstimate: "Prioritas layanan cepat area Balikpapan & sekitarnya",
    surveyNote: "Konsultasi titik pandang & estimasi konstruksi langsung via WA.",
  },
  {
    slug: "samarinda",
    type: "city",
    name: "Samarinda",
    shortName: "Samarinda",
    provinceName: "Kalimantan Timur",
    provinceSlug: "kalimantan-timur",
    badge: "Ibu Kota Provinsi",
    cities: ["Samarinda Kota", "Samarinda Ulu", "Samarinda Ilir", "Sungai Kunjang", "Samarinda Seberang", "Palaran"],
    highlights: [
      "Mendukung kebutuhan instansi pemerintah provinsi, gedung pertemuan, mall, serta reklame jalan raya Samarinda.",
      "Tersedia pilihan pixel pitch P1.5–P3 indoor dan P4–P10 outdoor tahan cuaca.",
      "Proses pengerjaan rapi lengkap dengan garansi resmi modul & power supply.",
    ],
    localIndustries: ["Pemerintahan Provinsi", "Pendidikan & Kampus", "Pertambangan", "Retail & Perbankan"],
    seoTitle: "Jasa Pembuatan Videotron Samarinda | Distributor LED Resmi",
    seoDescription:
      "Spesialis jasa pembuatan dan pemasangan LED Videotron di Samarinda, Kalimantan Timur. Harga kompetitif, bergaransi resmi, konsultasi via WhatsApp.",
    heroSummary:
      "Solusi LED Videotron beresolusi tinggi untuk kantor pemerintahan, ballroom, dan billboard komersial di seluruh wilayah Kota Samarinda.",
    deliveryEstimate: "Jadwal pengiriman & instalasi cepat ke Samarinda",
    surveyNote: "Dapatkan simulasi 3D dan penawaran harga transparan via WA.",
  },
  {
    slug: "ikn-nusantara",
    type: "city",
    name: "IKN Nusantara",
    shortName: "IKN Nusantara",
    provinceName: "Kalimantan Timur",
    provinceSlug: "kalimantan-timur",
    badge: "Kawasan Strategis",
    cities: ["KIPP IKN Nusantara", "Sepaku", "Penajam", "Waru", "Babulu", "Samboja"],
    highlights: [
      "Mendukung konsep Smart City IKN dengan LED Videotron efisiensi energi tinggi & kontrol CMS terpusat.",
      "Siap memenuhi standar kualitas untuk command center, gedung perkantoran, area publik, dan fasad modern.",
      "Koordinasi logistik dan instalasi terencana untuk proyek kawasan Penajam Paser Utara.",
    ],
    localIndustries: ["Infrastruktur Smart City", "Instansi Pusat", "BUMN & Konstruksi", "Command Center"],
    seoTitle: "Jasa Pembuatan Videotron IKN Nusantara | Smart City LED Display",
    seoDescription:
      "Penyedia LED Videotron Outdoor, Indoor Command Center & Digital Signage untuk kawasan IKN Nusantara & Penajam Paser Utara. Konsultasi proyek via WhatsApp.",
    heroSummary:
      "Mitra pengadaan dan instalasi LED Videotron modern berstandar tinggi untuk mendukung kebutuhan informasi digital, command center, dan ikon visual di IKN Nusantara.",
    deliveryEstimate: "Pengiriman langsung melalui koridor logistik Balikpapan – Sepaku",
    surveyNote: "Mendukung penyusunan spesifikasi teknis proyek & RAB lengkap.",
  },
  {
    slug: "banjarmasin",
    type: "city",
    name: "Banjarmasin",
    shortName: "Banjarmasin",
    provinceName: "Kalimantan Selatan",
    provinceSlug: "kalimantan-selatan",
    badge: "Kota Utama",
    cities: ["Banjarmasin Tengah", "Banjarmasin Utara", "Banjarmasin Selatan", "Banjarmasin Timur", "Banjarmasin Barat"],
    highlights: [
      "Solusi media iklan digital berdaya tarik tinggi di pusat bisnis dan perdagangan Kota Banjarmasin.",
      "Cocok untuk fasad ruko, hotel, rumah sakit, showroom otomotif, dan reklame sudut jalan.",
      "Garansi resmi dengan dukungan stok modul & konsultasi teknis jarak jauh.",
    ],
    localIndustries: ["Niaga & Perdagangan", "Perhotelan", "Rumah Sakit", "Media Reklame"],
    seoTitle: "Jasa Pembuatan Videotron Banjarmasin | Harga Distributor",
    seoDescription:
      "Jasa pembuatan dan pasang Videotron Outdoor & Indoor di Banjarmasin, Kalimantan Selatan. Tahan cuaca, warna tajam, bergaransi resmi.",
    heroSummary:
      "Tingkatkan efektivitas promosi dan tampilan gedung Anda di Banjarmasin dengan LED Videotron berkualitas tinggi dari distributor berpengalaman.",
    deliveryEstimate: "Pengiriman aman & berasuransi ke seluruh Banjarmasin",
    surveyNote: "Tim siap memberikan rekomendasi ukuran dan spesifikasi via WhatsApp.",
  },
  {
    slug: "banjarbaru",
    type: "city",
    name: "Banjarbaru",
    shortName: "Banjarbaru",
    provinceName: "Kalimantan Selatan",
    provinceSlug: "kalimantan-selatan",
    badge: "Ibu Kota Provinsi",
    cities: ["Banjarbaru Utara", "Banjarbaru Selatan", "Landasan Ulin", "Cempaka", "Liang Anggang"],
    highlights: [
      "Mendukung pusat perkantoran pemerintahan Provinsi Kalsel, kawasan bandara, dan gedung serbaguna Banjarbaru.",
      "Desain layar elegan indoor fine-pitch maupun billboard outdoor kecerahan tinggi.",
      "Layanan menyeluruh mulai fabrikasi rangka hingga training operator.",
    ],
    localIndustries: ["Pemerintahan Kalsel", "Bandara & Pariwisata", "Pendidikan", "Perumahan Modern"],
    seoTitle: "Jasa Pembuatan Videotron Banjarbaru | Indoor & Outdoor",
    seoDescription:
      "Distributor dan jasa pemasangan LED Videotron di Banjarbaru, Kalimantan Selatan. Cocok untuk instansi, aula, dan billboard. Konsultasi WA sekarang!",
    heroSummary:
      "Hadirkan tampilan visual berkelas untuk kantor pemerintahan, aula, dan pusat bisnis di Banjarbaru dengan dukungan instalasi profesional.",
    deliveryEstimate: "Siap kirim dan jadwalkan pemasangan ke Banjarbaru",
    surveyNote: "Tersedia estimasi RAB & konsultasi jarak pandang gratis.",
  },
  {
    slug: "pontianak",
    type: "city",
    name: "Pontianak",
    shortName: "Pontianak",
    provinceName: "Kalimantan Barat",
    provinceSlug: "kalimantan-barat",
    badge: "Ibu Kota Provinsi",
    cities: ["Pontianak Kota", "Pontianak Selatan", "Pontianak Tenggara", "Pontianak Barat", "Pontianak Timur", "Pontianak Utara"],
    highlights: [
      "Dirancang untuk menghadapi panas matahari khatulistiwa serta curah hujan tinggi di Kota Pontianak.",
      "Pilihan lengkap untuk billboard outdoor, video wall ballroom, panggung event, dan LED totem mall.",
      "Skema pengerjaan transparan dari desain hingga serah terima bergaransi.",
    ],
    localIndustries: ["Perbankan & Bisnis", "Perhotelan & EO", "Kuliner & Retail", "Pemerintahan"],
    seoTitle: "Jasa Pembuatan Videotron Pontianak | Kalbar Bergaransi",
    seoDescription:
      "Jasa pembuatan, penjualan, dan pemasangan LED Videotron di Pontianak, Kalimantan Barat. Outdoor tahan cuaca & Indoor resolusi tajam.",
    heroSummary:
      "Spesialis LED Videotron Indoor & Outdoor di Pontianak dengan tingkat kecerahan optimal untuk iklim khatulistiwa dan dukungan garansi resmi.",
    deliveryEstimate: "Pengiriman peti kargo aman langsung menuju Pontianak",
    surveyNote: "Hubungi WhatsApp untuk konsultasi teknis & contoh RAB proyek.",
  },
  {
    slug: "singkawang",
    type: "city",
    name: "Singkawang",
    shortName: "Singkawang",
    provinceName: "Kalimantan Barat",
    provinceSlug: "kalimantan-barat",
    badge: "Kota Pariwisata",
    cities: ["Singkawang Barat", "Singkawang Tengah", "Singkawang Timur", "Singkawang Selatan", "Singkawang Utara"],
    highlights: [
      "Ideal untuk promosi destinasi wisata, festival budaya tahunan, hotel, dan pusat kuliner Singkawang.",
      "Layar event modular siap pakai untuk kebutuhan panggung dan perayaan kota.",
      "Pemasangan profesional dengan struktur tahan angin pesisir.",
    ],
    localIndustries: ["Pariwisata & Festival", "Perhotelan", "Retail & Kuliner", "Event Organizer"],
    seoTitle: "Jasa Pembuatan Videotron Singkawang | Event & Outdoor",
    seoDescription:
      "Layanan jasa pembuatan & pemasangan LED Videotron di Singkawang, Kalimantan Barat untuk billboard, hotel, mall, dan festival event.",
    heroSummary:
      "Solusi layar LED Videotron modern untuk mendukung sektor pariwisata, perhotelan, dan event berskala besar di Kota Singkawang.",
    deliveryEstimate: "Distribusi aman melalui jalur Pontianak – Singkawang",
    surveyNote: "Konsultasikan ukuran panggung atau fasad gedung Anda via WhatsApp.",
  },
  {
    slug: "palangka-raya",
    type: "city",
    name: "Palangka Raya",
    shortName: "Palangka Raya",
    provinceName: "Kalimantan Tengah",
    provinceSlug: "kalimantan-tengah",
    badge: "Ibu Kota Provinsi",
    cities: ["Jekan Raya", "Pahandut", "Sabangau", "Bukit Batu", "Rakumpit"],
    highlights: [
      "Layanan videotron unggulan untuk aula instansi pemerintahan, kampus, rumah sakit, dan jalan utama Palangka Raya.",
      "Layar indoor seamless anti-flicker nyaman untuk rapat panjang dan live streaming.",
      "Harga langsung distributor lengkap dengan garansi purna jual.",
    ],
    localIndustries: ["Pemerintahan Kalteng", "Kampus & Sekolah", "Kesehatan", "Bisnis & Perbankan"],
    seoTitle: "Jasa Pembuatan Videotron Palangka Raya | Distributor Kalteng",
    seoDescription:
      "Jasa pembuatan dan pemasangan LED Videotron di Palangka Raya, Kalimantan Tengah. Indoor, Outdoor & Event dengan garansi resmi.",
    heroSummary:
      "Hadirkan kualitas visual kelas profesional di Palangka Raya untuk kebutuhan instansi, edukasi, komersial, hingga ruang pertemuan modern.",
    deliveryEstimate: "Pengiriman terjadwal ke seluruh area Palangka Raya",
    surveyNote: "Dapatkan rekomendasi pixel pitch terbaik sesuai anggaran proyek.",
  },
  {
    slug: "sampit",
    type: "city",
    name: "Sampit",
    shortName: "Sampit",
    provinceName: "Kalimantan Tengah",
    provinceSlug: "kalimantan-tengah",
    badge: "Pusat Bisnis Kalteng",
    cities: ["Mentawa Baru Ketapang", "Baamang", "Seranau", "Kota Besi"],
    highlights: [
      "Melayani pusat perdagangan dan industri perkebunan Kota Sampit (Kotawaringin Timur).",
      "Cocok untuk papan informasi publik, billboard jalan protokol, dan layar gedung pertemuan.",
      "Paket lengkap siap nyala dengan training operator yang mudah dipahami.",
    ],
    localIndustries: ["Agribisnis & Sawit", "Perdagangan", "Perbankan", "Pelabuhan & Logistik"],
    seoTitle: "Jasa Pembuatan Videotron Sampit | Kotawaringin Timur",
    seoDescription:
      "Jasa pembuatan & pasang LED Videotron di Sampit, Kotawaringin Timur, Kalimantan Tengah. Konsultasi ukuran & harga via WhatsApp.",
    heroSummary:
      "Layanan pembuatan LED Videotron Outdoor & Indoor berkualitas untuk mendukung pertumbuhan bisnis dan instansi di Kota Sampit.",
    deliveryEstimate: "Kargo terproteksi aman ke pelabuhan/gudang area Sampit",
    surveyNote: "Konsultasi estimasi harga & spesifikasi listrik gratis via WA.",
  },
  {
    slug: "tarakan",
    type: "city",
    name: "Tarakan",
    shortName: "Tarakan",
    provinceName: "Kalimantan Utara",
    provinceSlug: "kalimantan-utara",
    badge: "Kota Utama Kaltara",
    cities: ["Tarakan Tengah", "Tarakan Barat", "Tarakan Timur", "Tarakan Utara"],
    highlights: [
      "Menggunakan material kabinet tahan korosi udara laut untuk performa maksimal di Pulau Tarakan.",
      "Tersedia opsi outdoor IP65 untuk kawasan pelabuhan, bandara, dan jalan utama.",
      "Garansi resmi dengan panduan perawatan berkala yang jelas.",
    ],
    localIndustries: ["Energi & Maritim", "Bandara & Hotel", "Pemerintahan", "Perdagangan"],
    seoTitle: "Jasa Pembuatan Videotron Tarakan | Kalimantan Utara",
    seoDescription:
      "Distributor dan jasa pembuatan LED Videotron di Tarakan, Kalimantan Utara. Tahan korosi pesisir, bergaransi resmi, konsultasi WhatsApp.",
    heroSummary:
      "Solusi LED Videotron tahan cuaca pesisir untuk kebutuhan instansi, bisnis, perhotelan, dan media reklame di Kota Tarakan.",
    deliveryEstimate: "Pengiriman peti kayu aman via kargo laut ke Tarakan",
    surveyNote: "Tersedia konsultasi teknis struktur & kelistrikan via WhatsApp.",
  },
  {
    slug: "bontang",
    type: "city",
    name: "Bontang",
    shortName: "Bontang",
    provinceName: "Kalimantan Timur",
    provinceSlug: "kalimantan-timur",
    badge: "Kota Industri",
    cities: ["Bontang Utara", "Bontang Selatan", "Bontang Barat"],
    highlights: [
      "Berpengalaman memenuhi kebutuhan layar LED untuk area industri, auditorium perusahaan, dan ruang publik Bontang.",
      "Tersedia fitur auto-brightness & kontrol konten terpusat.",
      "Instalasi rapi mengutamakan standar keselamatan kerja (K3).",
    ],
    localIndustries: ["Industri & Petrokimia", "Energi", "Pemerintahan", "Olahraga & Publik"],
    seoTitle: "Jasa Pembuatan Videotron Bontang | Standar K3 & SNI",
    seoDescription:
      "Jasa pembuatan dan pemasangan LED Videotron di Bontang, Kalimantan Timur untuk perusahaan industri, gedung pertemuan, dan reklame outdoor.",
    heroSummary:
      "Layanan pengadaan LED Videotron Indoor & Outdoor berstandar K3 dan konstruksi SNI untuk kawasan industri dan instansi di Kota Bontang.",
    deliveryEstimate: "Pengiriman darat cepat dari koridor Kaltim ke Bontang",
    surveyNote: "Siap diskusi kebutuhan teknis & dokumen penawaran via WA.",
  },
  {
    slug: "ketapang",
    type: "city",
    name: "Ketapang",
    shortName: "Ketapang",
    provinceName: "Kalimantan Barat",
    provinceSlug: "kalimantan-barat",
    badge: "Pusat Industri Kalbar",
    cities: ["Delta Pawan", "Benua Kayong", "Muara Pawan", "Matan Hilir"],
    highlights: [
      "Cocok untuk kawasan perusahaan tambang, smelter, perkebunan, serta ruang rapat instansi di Ketapang.",
      "Komponen awet dan stabil untuk operasional nonstop 24 jam.",
      "Pendampingan penuh sejak perencanaan ukuran hingga instalasi selesai.",
    ],
    localIndustries: ["Smelter & Tambang", "Perkebunan", "Pemerintahan", "Retail Modern"],
    seoTitle: "Jasa Pembuatan Videotron Ketapang | Kalimantan Barat",
    seoDescription:
      "Jasa pembuatan dan pasang LED Videotron Outdoor & Indoor di Ketapang, Kalimantan Barat. Kualitas tinggi & bergaransi resmi.",
    heroSummary:
      "Hadirkan solusi display digital modern dan tangguh untuk kebutuhan korporat, instansi, dan promosi bisnis di Kabupaten Ketapang.",
    deliveryEstimate: "Pengiriman kargo berasuransi menuju wilayah Ketapang",
    surveyNote: "Konsultasikan spesifikasi dan ukuran layar Anda via WhatsApp.",
  },
];

export const ALL_WILAYAH: WilayahItem[] = [...PROVINCES, ...FEATURED_CITIES];

export function getWilayahBySlug(slug: string): WilayahItem | undefined {
  return ALL_WILAYAH.find((item) => item.slug === slug);
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Berapa harga pembuatan LED Videotron di Kalimantan?",
    answer:
      "Harga Videotron sangat bergantung pada jenis (Indoor/Outdoor/Event), pixel pitch (kerapatan lampu LED seperti P1.8, P2.5, P4, P5, atau P10), ukuran layar, serta tingkat kesulitan konstruksi rangka. Silakan gunakan kalkulator estimasi WhatsApp di halaman ini untuk mendapatkan rincian RAB transparan.",
  },
  {
    question: "Wilayah Kalimantan mana saja yang bisa dilayani?",
    answer:
      "Kami melayani seluruh 5 provinsi di Pulau Kalimantan beserta IKN Nusantara: Kalimantan Timur (Balikpapan, Samarinda, IKN, Bontang, Sangatta, Berau), Kalimantan Selatan (Banjarmasin, Banjarbaru, Batulicin, Tabalong), Kalimantan Barat (Pontianak, Singkawang, Ketapang, Sintang), Kalimantan Tengah (Palangka Raya, Sampit, Pangkalan Bun), dan Kalimantan Utara (Tarakan, Tanjung Selor, Nunukan).",
  },
  {
    question: "Apa perbedaan Videotron Indoor dan Outdoor?",
    answer:
      "Videotron Outdoor memiliki perlindungan tahan air dan debu (IP65) serta kecerahan sangat tinggi (6.000–8.000 nits) agar tetap jelas terlihat di bawah sinar matahari Kalimantan. Sedangkan Videotron Indoor memiliki jarak pixel lebih rapat (P1.2–P3) agar gambar sangat halus dilihat dari jarak dekat di dalam ruangan.",
  },
  {
    question: "Apakah harga sudah termasuk rangka baja dan pemasangan?",
    answer:
      "Kami menyediakan pilihan paket terima beres (turnkey) yang sudah termasuk modul LED, power supply, video processor, konstruksi rangka/tiang baja SNI, pengiriman, instalasi teknisi, kalibrasi, hingga pelatihan pengoperasian.",
  },
  {
    question: "Berapa lama proses pembuatan hingga Videotron siap nyala?",
    answer:
      "Untuk unit standar ready stock, proses perakitan dan uji kualitas (aging test) memakan waktu sekitar 1–2 minggu, dilanjutkan pengiriman dan instalasi lapangan 3–7 hari tergantung ukuran layar dan jarak lokasi di Kalimantan.",
  },
  {
    question: "Apakah tersedia garansi resmi dan dukungan sparepart?",
    answer:
      "Ya, setiap unit dilengkapi garansi resmi hingga 3 tahun (sesuai paket pilihan) mencakup modul LED, power supply, dan kartu kontrol. Kami juga menyediakan layanan konsultasi teknis 24/7 serta panduan perawatan agar usia pakai layar tetap panjang.",
  },
  {
    question: "Bagaimana cara memesan atau berkonsultasi?",
    answer:
      "Cukup klik tombol WhatsApp yang tersedia di website ini atau isi form Konfigurator Pesanan di atas untuk langsung terhubung ke tim kami. (Catatan: saat ini nomor WhatsApp dan foto proyek yang ditampilkan masih menggunakan data dummy demo).",
  },
];

export const ORDER_OPTIONS = {
  types: [
    "Videotron Outdoor (Billboard / Fasad)",
    "Videotron Indoor (Ballroom / Ruang Rapat)",
    "Videotron Event & Stage (Rental / Mobile)",
    "Videotron Custom 3D / Digital Totem",
  ],
  sizes: [
    "2m × 3m (6 m²)",
    "3m × 5m (15 m²)",
    "4m × 6m (24 m²)",
    "5m × 10m (50 m²)",
    "Ukuran Custom / Belum Tahu",
  ],
  pitches: [
    "P1.8 / P2.5 (Indoor Jarak Dekat)",
    "P4 / P5 (Outdoor Populer)",
    "P8 / P10 (Billboard Besar)",
    "Belum Tahu (Minta Rekomendasi)",
  ],
  locations: [
    "Balikpapan — Kaltim",
    "Samarinda — Kaltim",
    "IKN Nusantara — Kaltim",
    "Bontang / Sangatta / Berau — Kaltim",
    "Banjarmasin — Kalsel",
    "Banjarbaru / Martapura — Kalsel",
    "Batulicin / Tabalong — Kalsel",
    "Pontianak — Kalbar",
    "Singkawang / Ketapang / Sintang — Kalbar",
    "Palangka Raya — Kalteng",
    "Sampit / Pangkalan Bun — Kalteng",
    "Tarakan — Kaltara",
    "Tanjung Selor / Nunukan / Malinau — Kaltara",
    "Kota / Kabupaten Lain di Kalimantan",
  ],
};
