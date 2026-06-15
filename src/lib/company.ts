// Central source of truth for company content, sourced from the
// PT Bintang Meranti Persada Company Profile (No. Reg. 1871885).

export const company = {
  name: "PT Bintang Meranti Persada",
  shortName: "BMP",
  registration: "1871885",
  founded: "17 Mei 2024",
  tagline: "Spesialis Pengangkutan Batubara dengan Floating Crane",
  email: "bintangmerantipersada@gmail.com",
  fleet: ["FC Sumber 1001", "FC Sumber 1002"],
  partner: "PT Kaltim Prima Coal (KPC)",
  location: "Tanjung Bara, Sangatta, Kutai Timur, Kalimantan Timur",
  leadership: [
    { role: "Komisaris Utama", name: "Tjen Ricky" },
    { role: "Direktur Utama", name: "William Octavius" },
  ],
  offices: [
    {
      label: "Kantor Pusat (Jakarta)",
      address:
        "Jl. Sukarjo Wiryopranoto No.11 C-D, Kel. Mangga Besar, Kec. Taman Sari, Jakarta Barat 11150",
    },
    {
      label: "Kantor Support (Balikpapan)",
      address:
        "Jl. Syarifuddin Yoes Ruko Pelangi E-17, Balikpapan, Kalimantan Timur",
    },
    {
      label: "Kantor Operasional (Sangatta)",
      address:
        "Jl. APT. PRANOTO No 106 RT 39, Sangatta Utara, Kutai Timur, Kalimantan Timur",
    },
  ],
};

export const stats = [
  { number: 2, suffix: " Unit", label: "Floating Crane Aktif" },
  { number: 3754110, suffix: " MT", label: "Total Muatan Dibongkar" },
  { number: 24, suffix: " Jam", label: "Operasional Non-Stop" },
  { text: "IUJP", label: "Izin Usaha Resmi" },
];

// Section 1 — Company identity table
export const identity: { label: string; value: string }[] = [
  { label: "Nama Perusahaan", value: "PT Bintang Meranti Persada" },
  { label: "No. Registrasi", value: "1871885 (Kemenkumham Republik Indonesia)" },
  { label: "Tanggal Pendirian", value: "17 Mei 2024" },
  { label: "Jenis Badan Usaha", value: "Perseroan Terbatas (PT) — Swasta Nasional" },
  {
    label: "Kepemilikan / Grup",
    value:
      "Gabungan 2 Grup Pelayaran: PT Bintang Manunggal Pratama & PT Menara Bahtera Perkasa",
  },
  { label: "Bidang Usaha Utama", value: "Pelayaran & Kontraktor Pertambangan" },
  {
    label: "Izin Usaha",
    value: "IUJP — Pengangkutan SBU (Batubara) Menggunakan Tongkang",
  },
  { label: "Jenis Armada", value: "Floating Crane (FC) — 2 Unit" },
  { label: "Mitra Operasional", value: "PT Kaltim Prima Coal (KPC) — Sangatta" },
  { label: "Pabrikan FC", value: "Pabrikan China (2 Set Floating Crane)" },
];

// Section 3 — Vision, Mission, Values
export const vision =
  "Menjadi perusahaan pelayaran dan jasa pertambangan yang andal, profesional, dan terpercaya dalam mendukung operasional pengangkutan batubara di Kalimantan Timur.";

export const mission = [
  "Mengoperasikan armada Floating Crane secara aman, efisien, dan sesuai standar keselamatan maritim internasional.",
  "Memberikan layanan pengangkutan batubara yang tepat waktu dan berkualitas tinggi kepada mitra industri.",
  "Membangun kemitraan jangka panjang yang saling menguntungkan dengan klien, terutama PT Kaltim Prima Coal.",
  "Mengembangkan kompetensi SDM di bidang operasional kapal dan pertambangan.",
];

export const values = [
  "Keselamatan",
  "Keandalan",
  "Profesionalisme",
  "Integritas",
  "Kemitraan",
];

// Operational chronology
export const timeline = [
  {
    date: "17 Mei 2024",
    event:
      "PT Bintang Meranti Persada resmi didirikan — gabungan PT Bintang Manunggal Pratama & PT Menara Bahtera Perkasa.",
  },
  {
    date: "Mei 2025",
    event:
      "Operasional perdana — FC Sumber 1001 & 1002 mulai beroperasi di Muara Berau, Samarinda, melayani shipper batubara per Purchase Order.",
  },
  {
    date: "Mei – Nov 2025",
    event:
      "Operasional aktif di Muara Berau, Samarinda — kedua unit FC bongkar muat batubara dari tongkang ke mother vessel.",
  },
  {
    date: "Awal Des 2025",
    event:
      "FC Sumber 1001 bergeser ke kawasan KPC, Tanjung Bara, Sangatta — memulai operasional perdana di area KPC.",
  },
  {
    date: "Akhir Des 2025",
    event:
      "FC Sumber 1002 menyusul ke KPC Sangatta — kedua unit beroperasi penuh di Wilayah Tersus PT KPC di bawah kendali Department CHTO.",
  },
];

// Section 5 — Services
export const services = [
  {
    no: "01",
    title: "Operasional Floating Crane",
    desc: "Pengoperasian 2 unit FC (Sumber 1001 & 1002) untuk bongkar muat dan transshipment batubara di perairan KPC.",
    tag: "Aktif — 24 Jam",
  },
  {
    no: "02",
    title: "Pengangkutan Batubara (SBU via Tongkang)",
    desc: "Pengangkutan batubara dari tongkang ke kapal induk (mother vessel) menggunakan floating crane sesuai IUJP.",
    tag: "Inti Bisnis",
  },
  {
    no: "03",
    title: "Ship-to-Ship / Transshipment",
    desc: "Pemindahan muatan batubara dari barge ke kapal besar ekspor di area anchorage Tanjung Bara, Sangatta.",
    tag: "OPL / Anchorage",
  },
  {
    no: "04",
    title: "Jasa Kontraktor Pertambangan",
    desc: "Penyediaan jasa kontraktor pertambangan terintegrasi dengan operasi pengangkutan batubara, sesuai izin IUJP.",
    tag: "Sesuai IUJP",
  },
  {
    no: "05",
    title: "Pengelolaan Armada Maritime",
    desc: "Pengelolaan, pemeliharaan, dan perbaikan armada Floating Crane untuk memastikan ketersediaan dan keandalan unit.",
    tag: "Preventif & Korektif",
  },
];

// Section 6 — Permits & legality
export const permits = [
  { type: "Akta Pendirian PT", detail: "Perseroan Terbatas", status: "Aktif" },
  { type: "No. Registrasi Kemenkumham", detail: "1871885 — Kemenkumham RI", status: "Terdaftar" },
  {
    type: "IUJP",
    detail: "Pengangkutan SBU (Batubara) Menggunakan Tongkang — Kementerian ESDM RI",
    status: "Aktif",
  },
  {
    type: "Izin Pelayaran",
    detail: "Izin operasional kapal/floating crane — Dirjen Hubla, Kemenhub RI",
    status: "Aktif",
  },
  {
    type: "Dokumen Armada",
    detail: "Surat Laut, Sertifikat Keselamatan, dan dokumen teknis FC Sumber 1001 & 1002",
    status: "Aktif",
  },
];

// Section 9 — Strengths
export const strengths = [
  {
    title: "Fokus & Spesialisasi",
    desc: "Spesialis pengangkutan batubara via floating crane, dengan pengalaman operasional langsung di kawasan KPC — salah satu lingkungan maritim tersibuk di Indonesia.",
  },
  {
    title: "IUJP Resmi Bidang SBU",
    desc: "Memiliki IUJP sah dari pemerintah untuk pengangkutan batubara menggunakan tongkang, menjamin kepatuhan hukum & regulasi pertambangan.",
  },
  {
    title: "Armada 2 Unit FC Aktif",
    desc: "Mengoperasikan 2 unit Floating Crane secara bersamaan, meningkatkan kapasitas layanan dan redundansi operasional.",
  },
  {
    title: "Mitra KPC Terpercaya",
    desc: "Beroperasi langsung di kawasan PT Kaltim Prima Coal — bukti kepercayaan dari salah satu perusahaan tambang batubara terbesar di dunia.",
  },
  {
    title: "Operasional 24 Jam",
    desc: "Kapabilitas operasional non-stop 24 jam/7 hari untuk mendukung jadwal loading dan ekspor batubara KPC yang padat.",
  },
  {
    title: "Kepatuhan HSE",
    desc: "Beroperasi sesuai standar HSE KPC yang ketat — keselamatan maritim, perlindungan lingkungan, dan kesehatan kerja awak kapal.",
  },
];

// Section 4 & 11 — Fleet units with specs
export type FleetUnit = {
  name: string;
  code: string;
  image: string;
  caption: string;
  specs: { label: string; value: string }[];
};

export const fleet: FleetUnit[] = [
  {
    name: "FC Sumber 1001",
    code: "FQ4035",
    image:
      "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&w=1600&q=80",
    caption: "Ponton biru-abu, crane kuning, rumah mesin merah, grab bucket clamshell 4-rope",
    specs: [
      { label: "Pabrikan Mesin", value: "Guangxi Yuchai Machinery Co., Ltd (China)" },
      { label: "MG (Genset Crane)", value: "Yuchai YC8CL1630L-C20 · 1.200 kW @ 1.000 rpm" },
      { label: "ME1 & ME2 (Propulsi)", value: "Yuchai YC6C480L-C20 · 352 kW @ 1.000 rpm" },
      { label: "Sistem Kontrol Crane", value: "Resistor Bank (controller bypass)" },
      { label: "Grab Bucket", value: "Clamshell 4-Rope Mekanikal ~22 m³" },
      { label: "Kapasitas Angkat (SWL)", value: "45 ton" },
      { label: "Duty Class", value: "A6 (Heavy Duty — Continuous)" },
      { label: "Status", value: "Aktif Beroperasi" },
    ],
  },
  {
    name: "FC Sumber 1002",
    code: "FQ5035",
    image:
      "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1600&q=80",
    caption: "Ponton hitam-abu, crane kuning, rumah mesin merah, grab bucket merah",
    specs: [
      { label: "Pabrikan Mesin", value: "Weichai Heavy Machinery / Weichai Power Co., Ltd (China)" },
      { label: "MG (Genset Crane)", value: "Weichai XCW8200ZD-2 · 1.104 kW @ 1.000 rpm" },
      { label: "ME1 & ME2 (Propulsi)", value: "Weichai 8170ZC480-2 · 363 kW @ 1.200 rpm" },
      { label: "Sistem Kontrol Crane", value: "VFD / Inverter (kontrol halus)" },
      { label: "Grab Bucket", value: "Clamshell 4-Rope Mekanikal ~26 m³" },
      { label: "Kapasitas Angkat (SWL)", value: "55 ton (estimasi)" },
      { label: "Duty Class", value: "A6 (Heavy Duty — Continuous)" },
      { label: "Status", value: "Aktif Beroperasi" },
    ],
  },
];

// Section 7 — KPC operational context
export const kpcContext = {
  intro:
    "PT Kaltim Prima Coal (KPC) adalah salah satu perusahaan tambang batubara terbesar di dunia, berlokasi di Sangatta, Kutai Timur. Terminal Batubara Tanjung Bara milik KPC adalah salah satu terminal ekspor batubara tersibuk di dunia, dengan kapasitas angkut melebihi 38 juta ton per tahun (2023).",
  role: [
    "Mengoperasikan FC Sumber 1001 & 1002 untuk ship-to-ship transfer batubara dari tongkang ke kapal induk ekspor.",
    "Memastikan availability dan keandalan kedua unit floating crane untuk mendukung target throughput ekspor KPC.",
    "Mendukung operasional 24 jam di kawasan anchorage Tanjung Bara dalam segala kondisi cuaca.",
    "Mematuhi seluruh persyaratan HSE (Health, Safety & Environment) yang ditetapkan KPC.",
  ],
};
