// src/types.ts 

// ====== Spesialis ======
export type Speciality =
  | "Ortodontia"
  | "Periodonsia"
  | "Bedah Mulut"
  | "Konservasi Gigi"
  | "Dokter Gigi Umum";

// ====== Jadwal ======
export type DayOfWeek =
  | "Senin"
  | "Selasa"
  | "Rabu"
  | "Kamis"
  | "Jumat"
  | "Sabtu"
  | "Minggu";

export interface Schedule {
  day: DayOfWeek;
  slots: string[]; // contoh: ["08.00 - 10.00", "12.00 - 16.00"]
}

// ====== Dokter ======
export interface Doctor {
  id: string;
  name: string;
  degree: string;
  speciality: Speciality; // perhatikan ejaannya: speciality
  photo: string;
  tags: string[];
  bio?: string;            // ringkas info dokter
  schedules: Schedule[];   // jadwal praktik

  // === Tambahan untuk kartu "Riwayat Pendidikan" (opsional) ===
  education?: string[];    // contoh: ["S1 Kedokteran Gigi – UNAIR (2009)", "Sp.KG – UI (2015)"]
}

// ====== Artikel ======
export interface Article {
  id: string;
  slug: string;         // untuk route /artikel/:slug
  title: string;
  image: string;
  excerpt: string;
  url: string;          // ex: `/artikel/<slug>`
  content?: string[];   // paragraf-paragraf artikel
}
