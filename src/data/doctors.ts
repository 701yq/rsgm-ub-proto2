// src/data/doctors.ts
import type { Doctor } from "../types";

export const DOCTORS: Doctor[] = [
  /* ===================== ORTODONTIA (5) ===================== */
  {
    id: "ortho-salman-pratama",
    name: "drg. Salman Pratama, Sp.Ort",
    degree: "Spesialis Ortodonsia",
    speciality: "Ortodontia",
    photo:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop",
    tags: ["kawat gigi", "aligner", "maloklusi", "overbite"],
    bio:
      "Menangani perawatan ortodonti menyeluruh—dari behel metal, ceramic, hingga clear aligner.",
    schedules: [
      { day: "Senin", slots: ["08.00 - 12.00"] },
      { day: "Rabu", slots: ["13.00 - 16.00"] },
      { day: "Jumat", slots: ["09.00 - 12.00"] },
    ],
  },
  {
    id: "ortho-anastasia-widjaja",
    name: "drg. Anastasia Widjaja, Sp.Ort",
    degree: "Spesialis Ortodonsia",
    speciality: "Ortodontia",
    photo:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop",
    tags: ["behel", "crossbite", "diastema"],
    bio:
      "Fokus pada perawatan interseptif dan koreksi maloklusi remaja.",
    schedules: [
      { day: "Selasa", slots: ["10.00 - 13.00"] },
      { day: "Kamis", slots: ["14.00 - 17.00"] },
      { day: "Sabtu", slots: ["09.00 - 12.00"] },
    ],
  },
  {
    id: "ortho-rizky-maulana",
    name: "drg. Rizky Maulana, Sp.Ort",
    degree: "Spesialis Ortodonsia",
    speciality: "Ortodontia",
    photo:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop",
    tags: ["aligner", "crowding", "behel estetik"],
    bio:
      "Berpengalaman pada clear aligner dan perawatan ortodonti dewasa.",
    schedules: [
      { day: "Senin", slots: ["13.00 - 16.00"] },
      { day: "Kamis", slots: ["08.00 - 12.00"] },
      { day: "Jumat", slots: ["14.00 - 17.00"] },
    ],
  },
  {
    id: "ortho-maria-situmorang",
    name: "drg. Maria Situmorang, Sp.Ort",
    degree: "Spesialis Ortodonsia",
    speciality: "Ortodontia",
    photo:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop",
    tags: ["retainer", "open bite", "ortho anak"],
    bio:
      "Minat pada perawatan ortodonti anak dan stabilisasi hasil dengan retainer.",
    schedules: [
      { day: "Selasa", slots: ["08.00 - 12.00"] },
      { day: "Rabu", slots: ["14.00 - 17.00"] },
      { day: "Sabtu", slots: ["10.00 - 13.00"] },
    ],
  },
  {
    id: "ortho-yoga-pradipta",
    name: "drg. Yoga Pradipta, Sp.Ort",
    degree: "Spesialis Ortodonsia",
    speciality: "Ortodontia",
    photo:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop",
    tags: ["behel self-ligating", "deep bite"],
    bio:
      "Menggabungkan pendekatan digital dalam perencanaan perawatan ortodonti.",
    schedules: [
      { day: "Rabu", slots: ["08.00 - 11.00"] },
      { day: "Kamis", slots: ["13.00 - 16.00"] },
      { day: "Jumat", slots: ["09.00 - 11.00"] },
    ],
  },

  /* ===================== PERIODONSIA (5) ===================== */
  {
    id: "perio-dita-kusuma",
    name: "drg. Dita Kusuma, Sp.Perio",
    degree: "Spesialis Periodonsia",
    speciality: "Periodonsia",
    photo:
      "https://images.unsplash.com/photo-1550831107-1553da8c8464?q=80&w=800&auto=format&fit=crop",
    tags: ["gusi berdarah", "scaling", "flap surgery"],
    bio:
      "Menangani penyakit gusi dari tahap ringan hingga lanjutan, termasuk bedah periodontal.",
    schedules: [
      { day: "Senin", slots: ["09.00 - 12.00"] },
      { day: "Kamis", slots: ["14.00 - 17.00"] },
      { day: "Sabtu", slots: ["08.00 - 11.00"] },
    ],
  },
  {
    id: "perio-firman-saputra",
    name: "drg. Firman Saputra, Sp.Perio",
    degree: "Spesialis Periodonsia",
    speciality: "Periodonsia",
    photo:
      "https://images.unsplash.com/photo-1550831107-1553da8c8464?q=80&w=800&auto=format&fit=crop",
    tags: ["periodontitis", "cangkok gusi"],
    bio:
      "Fokus pada regenerasi jaringan periodontal dan pencegahan periodontitis.",
    schedules: [
      { day: "Selasa", slots: ["13.00 - 16.00"] },
      { day: "Rabu", slots: ["09.00 - 12.00"] },
      { day: "Jumat", slots: ["13.00 - 16.00"] },
    ],
  },
  {
    id: "perio-niken-rahayu",
    name: "drg. Niken Rahayu, Sp.Perio",
    degree: "Spesialis Periodonsia",
    speciality: "Periodonsia",
    photo:
      "https://images.unsplash.com/photo-1550831107-1553da8c8464?q=80&w=800&auto=format&fit=crop",
    tags: ["scaling root planing", "hipersensitivitas gigi"],
    bio:
      "Komitmen pada terapi non-bedah yang efektif dan nyaman untuk pasien.",
    schedules: [
      { day: "Senin", slots: ["14.00 - 17.00"] },
      { day: "Kamis", slots: ["09.00 - 12.00"] },
      { day: "Sabtu", slots: ["10.00 - 12.00"] },
    ],
  },
  {
    id: "perio-adi-wijaya",
    name: "drg. Adi Wijaya, Sp.Perio",
    degree: "Spesialis Periodonsia",
    speciality: "Periodonsia",
    photo:
      "https://images.unsplash.com/photo-1550831107-1553da8c8464?q=80&w=800&auto=format&fit=crop",
    tags: ["graft jaringan lunak", "pemeliharaan implan"],
    bio:
      "Berpengalaman pada terapi suportif periodontal pasca-implan.",
    schedules: [
      { day: "Selasa", slots: ["09.00 - 12.00"] },
      { day: "Rabu", slots: ["14.00 - 17.00"] },
      { day: "Jumat", slots: ["08.00 - 10.00"] },
    ],
  },
  {
    id: "perio-laras-ayu",
    name: "drg. Laras Ayu, Sp.Perio",
    degree: "Spesialis Periodonsia",
    speciality: "Periodonsia",
    photo:
      "https://images.unsplash.com/photo-1550831107-1553da8c8464?q=80&w=800&auto=format&fit=crop",
    tags: ["gusi bengkak", "periodontal maintenance"],
    bio:
      "Mengutamakan edukasi kebersihan mulut untuk mencegah kekambuhan.",
    schedules: [
      { day: "Rabu", slots: ["08.00 - 11.00"] },
      { day: "Kamis", slots: ["13.00 - 16.00"] },
      { day: "Jumat", slots: ["15.00 - 17.00"] },
    ],
  },

  /* ===================== BEDAH MULUT (5) ===================== */
  {
    id: "oms-bayu-prakoso",
    name: "drg. Bayu Prakoso, Sp.BM",
    degree: "Spesialis Bedah Mulut & Maksilofasial",
    speciality: "Bedah Mulut",
    photo:
      "https://images.unsplash.com/photo-1587929124735-f57fee844891?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070",
    tags: ["odontektomi", "impaksi", "luka wajah"],
    bio:
      "Berpengalaman menangani bedah gigi bungsu impaksi dan trauma oromaksilofasial.",
    schedules: [
      { day: "Senin", slots: ["08.00 - 11.00"] },
      { day: "Kamis", slots: ["13.00 - 16.00"] },
      { day: "Sabtu", slots: ["08.00 - 10.00"] },
    ],
  },
  {
    id: "oms-dwi-ananda",
    name: "drg. Dwi Ananda, Sp.BM",
    degree: "Spesialis Bedah Mulut & Maksilofasial",
    speciality: "Bedah Mulut",
    photo:
      "https://images.unsplash.com/photo-1587929124735-f57fee844891?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070",
    tags: ["kista rahang", "fraktur rahang"],
    bio:
      "Fokus pada manajemen kista dan kelainan patologis rongga mulut.",
    schedules: [
      { day: "Selasa", slots: ["10.00 - 13.00"] },
      { day: "Rabu", slots: ["13.00 - 16.00"] },
      { day: "Jumat", slots: ["09.00 - 11.00"] },
    ],
  },
  {
    id: "oms-rahma-ardiani",
    name: "drg. Rahma Ardiani, Sp.BM",
    degree: "Spesialis Bedah Mulut & Maksilofasial",
    speciality: "Bedah Mulut",
    photo:
      "https://images.unsplash.com/photo-1587929124735-f57fee844891?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070",
    tags: ["bedah minor", "biopsi"],
    bio:
      "Mengutamakan tindakan bedah minor yang aman dan minimal invasif.",
    schedules: [
      { day: "Senin", slots: ["14.00 - 17.00"] },
      { day: "Kamis", slots: ["08.00 - 11.00"] },
      { day: "Jumat", slots: ["13.00 - 16.00"] },
    ],
  },
  {
    id: "oms-hendra-pramana",
    name: "drg. Hendra Pramana, Sp.BM",
    degree: "Spesialis Bedah Mulut & Maksilofasial",
    speciality: "Bedah Mulut",
    photo:
      "https://images.unsplash.com/photo-1587929124735-f57fee844891?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070",
    tags: ["impaksi kompleks", "operasi gigi tertanam"],
    bio:
      "Berpengalaman pada odontektomi gigi bungsu kompleks.",
    schedules: [
      { day: "Selasa", slots: ["08.00 - 11.00"] },
      { day: "Rabu", slots: ["15.00 - 17.00"] },
      { day: "Sabtu", slots: ["10.00 - 12.00"] },
    ],
  },
  {
    id: "oms-nadia-rahmi",
    name: "drg. Nadia Rahmi, Sp.BM",
    degree: "Spesialis Bedah Mulut & Maksilofasial",
    speciality: "Bedah Mulut",
    photo:
      "https://images.unsplash.com/photo-1587929124735-f57fee844891?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070",
    tags: ["laser surgery", "lesi mukosa"],
    bio:
      "Minat pada penggunaan laser untuk lesi jaringan lunak rongga mulut.",
    schedules: [
      { day: "Rabu", slots: ["08.00 - 10.00"] },
      { day: "Kamis", slots: ["14.00 - 17.00"] },
      { day: "Jumat", slots: ["10.00 - 12.00"] },
    ],
  },

  /* ===================== KONSERVASI GIGI (5) ===================== */
  {
    id: "kg-dian-prameswari",
    name: "drg. Dian Prameswari, Sp.KG",
    degree: "Spesialis Konservasi Gigi",
    speciality: "Konservasi Gigi",
    photo:
      "https://images.unsplash.com/photo-1609918438269-9a4c5f8fe3a4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070",
    tags: ["tambal komposit", "perawatan saluran akar"],
    bio:
      "Mengutamakan perawatan restoratif estetik dan endodontik yang presisi.",
    schedules: [
      { day: "Senin", slots: ["09.00 - 12.00"] },
      { day: "Kamis", slots: ["13.00 - 16.00"] },
      { day: "Sabtu", slots: ["08.00 - 11.00"] },
    ],
  },
  {
    id: "kg-alvin-nugroho",
    name: "drg. Alvin Nugroho, Sp.KG",
    degree: "Spesialis Konservasi Gigi",
    speciality: "Konservasi Gigi",
    photo:
      "https://images.unsplash.com/photo-1609918438269-9a4c5f8fe3a4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070",
    tags: ["onlay", "inlay", "post-core"],
    bio:
      "Fokus pada restorasi indirek dan perbaikan gigi fraktur.",
    schedules: [
      { day: "Selasa", slots: ["13.00 - 16.00"] },
      { day: "Rabu", slots: ["09.00 - 12.00"] },
      { day: "Jumat", slots: ["14.00 - 17.00"] },
    ],
  },
  {
    id: "kg-salsa-nuraini",
    name: "drg. Salsa Nuraini, Sp.KG",
    degree: "Spesialis Konservasi Gigi",
    speciality: "Konservasi Gigi",
    photo:
      "https://images.unsplash.com/photo-1609918438269-9a4c5f8fe3a4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070",
    tags: ["bleaching", "veneers"],
    bio:
      "Minat pada perawatan estetik gigi anterior dan smile design.",
    schedules: [
      { day: "Senin", slots: ["14.00 - 17.00"] },
      { day: "Kamis", slots: ["09.00 - 12.00"] },
      { day: "Jumat", slots: ["09.00 - 11.00"] },
    ],
  },
  {
    id: "kg-rafli-wanasmara",
    name: "drg. Rafli Wanasmara, Sp.KG",
    degree: "Spesialis Konservasi Gigi",
    speciality: "Konservasi Gigi",
    photo:
      "https://images.unsplash.com/photo-1609918438269-9a4c5f8fe3a4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070",
    tags: ["endodontik mikroskop", "re-treatment PSA"],
    bio:
      "Berpengalaman menangani kasus endodontik kompleks dengan mikroskop.",
    schedules: [
      { day: "Selasa", slots: ["08.00 - 11.00"] },
      { day: "Rabu", slots: ["14.00 - 17.00"] },
      { day: "Sabtu", slots: ["10.00 - 12.00"] },
    ],
  },
  {
    id: "kg-yuni-rahayu",
    name: "drg. Yuni Rahayu, Sp.KG",
    degree: "Spesialis Konservasi Gigi",
    speciality: "Konservasi Gigi",
    photo:
      "https://images.unsplash.com/photo-1609918438269-9a4c5f8fe3a4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070",
    tags: ["sensitivitas gigi", "komposit estetik"],
    bio:
      "Mengutamakan konservasi jaringan gigi dan hasil estetik natural.",
    schedules: [
      { day: "Rabu", slots: ["08.00 - 11.00"] },
      { day: "Kamis", slots: ["14.00 - 16.00"] },
      { day: "Jumat", slots: ["11.00 - 13.00"] },
    ],
  },

  /* ===================== DOKTER GIGI UMUM (5) ===================== */
  {
    id: "gp-fauzan-ramadhan",
    name: "drg. Fauzan Ramadhan",
    degree: "Dokter Gigi Umum",
    speciality: "Dokter Gigi Umum",
    photo:
      "https://images.unsplash.com/photo-1588776814546-daab30f310ce?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974",
    tags: ["karies", "pencabutan sederhana", "scaling"],
    bio:
      "Layanan kesehatan gigi primer—pemeriksaan, pembersihan, dan perawatan karies.",
    schedules: [
      { day: "Senin", slots: ["08.00 - 12.00"] },
      { day: "Rabu", slots: ["13.00 - 16.00"] },
      { day: "Jumat", slots: ["09.00 - 11.30"] },
    ],
  },
  {
    id: "gp-amelia-putri",
    name: "drg. Amelia Putri",
    degree: "Dokter Gigi Umum",
    speciality: "Dokter Gigi Umum",
    photo:
      "https://images.unsplash.com/photo-1588776814546-daab30f310ce?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974",
    tags: ["tambal gigi", "edukasi kebersihan mulut"],
    bio:
      "Ramah anak, fokus pada pencegahan dan edukasi kesehatan gigi keluarga.",
    schedules: [
      { day: "Selasa", slots: ["09.00 - 12.00"] },
      { day: "Kamis", slots: ["14.00 - 17.00"] },
      { day: "Sabtu", slots: ["08.00 - 11.00"] },
    ],
  },
  {
    id: "gp-ihsan-mulyana",
    name: "drg. Ihsan Mulyana",
    degree: "Dokter Gigi Umum",
    speciality: "Dokter Gigi Umum",
    photo:
      "https://images.unsplash.com/photo-1588776814546-daab30f310ce?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974",
    tags: ["gigi sensitif", "perawatan dasar"],
    bio:
      "Melayani perawatan gigi dasar dan rujukan ke spesialis bila diperlukan.",
    schedules: [
      { day: "Senin", slots: ["14.00 - 17.00"] },
      { day: "Kamis", slots: ["08.00 - 11.00"] },
      { day: "Jumat", slots: ["13.00 - 16.00"] },
    ],
  },
  {
    id: "gp-sri-wulandari",
    name: "drg. Sri Wulandari",
    degree: "Dokter Gigi Umum",
    speciality: "Dokter Gigi Umum",
    photo:
      "https://images.unsplash.com/photo-1588776814546-daab30f310ce?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974",
    tags: ["konseling oral hygiene", "pencabutan"],
    bio:
      "Mengutamakan komunikasi yang nyaman dan transparan dalam perawatan.",
    schedules: [
      { day: "Selasa", slots: ["13.00 - 16.00"] },
      { day: "Rabu", slots: ["09.00 - 11.30"] },
      { day: "Sabtu", slots: ["10.00 - 12.00"] },
    ],
  },
  {
    id: "gp-yoga-saputra",
    name: "drg. Yoga Saputra",
    degree: "Dokter Gigi Umum",
    speciality: "Dokter Gigi Umum",
    photo:
      "https://images.unsplash.com/photo-1588776814546-daab30f310ce?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974",
    tags: ["penambalan estetik", "karies anak"],
    bio:
      "Melayani perawatan restoratif estetik dan konsultasi gigi anak.",
    schedules: [
      { day: "Rabu", slots: ["14.00 - 17.00"] },
      { day: "Kamis", slots: ["09.00 - 12.00"] },
      { day: "Jumat", slots: ["08.00 - 10.00"] },
    ],
  },
];
