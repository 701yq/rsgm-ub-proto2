// src/pages/DoctorDetail.tsx
import { Link, useLocation, useParams } from "react-router-dom";
import { DOCTORS } from "../data/doctors";
import Breadcrumbs from "../components/Breadcrumbs";
import type { Schedule } from "../types";

export default function DoctorDetail() {
  const { id } = useParams();
  const location = useLocation();
  const fromSpeciality = (location.state as any)?.fromSpeciality as
    | { slug: string; label: string }
    | undefined;

  const doctor = DOCTORS.find((d) => d.id === id);

  if (!doctor) {
    return (
      <div className="container-w py-10">
        <p className="text-slate-600">Dokter tidak ditemukan.</p>
      </div>
    );
  }

  const breadcrumbItems = [
    { label: "Beranda", to: "/" },
    ...(fromSpeciality
      ? [{ label: fromSpeciality.label, to: `/layanan/${fromSpeciality.slug}` }]
      : []),
    { label: doctor.name },
  ];

  // Urutkan hari supaya rapi (Senin..Minggu)
  const order: Record<string, number> = {
    Senin: 1,
    Selasa: 2,
    Rabu: 3,
    Kamis: 4,
    Jumat: 5,
    Sabtu: 6,
    Minggu: 7,
  };
  const sortedSchedules = [...doctor.schedules].sort(
    (a: Schedule, b: Schedule) => (order[a.day] ?? 99) - (order[b.day] ?? 99)
  );

  return (
    <div className="container-w py-8">
      {/* ====== Breadcrumbs ====== */}
      <div className="mb-5">
        <Breadcrumbs items={breadcrumbItems} />
      </div>

      {/* ====== Header (nama + gelar + badge) ====== */}
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-slate-900 tracking-tight">
          {doctor.name}
        </h1>
        <p className="text-slate-600">{doctor.degree}</p>
        <div className="mt-3 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200">
          {doctor.speciality}
        </div>
      </div>

      {/* ====== Grid 2 kolom: kiri (foto+jadwal+CTA) | kanan (bio+pendidikan) ====== */}
      <div className="grid gap-8 md:grid-cols-[320px_1fr]">
        {/* ---- Kiri ---- */}
        <aside className="space-y-6">
          {/* Foto dokter (lebih kecil dan rapi) */}
          <div className="rounded-xl2 overflow-hidden ring-1 ring-slate-200 bg-white">
            <img
              src={doctor.photo}
              alt={doctor.name}
              className="h-64 w-full object-cover"
            />
          </div>

          {/* Jadwal praktik */}
          <div className="rounded-xl2 overflow-hidden ring-1 ring-slate-200 bg-white">
            <div className="bg-slate-50 px-4 py-3 font-semibold">Jadwal Praktik</div>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-600 border-b border-slate-200">
                  <th className="px-4 py-2 w-36">Hari</th>
                  <th className="px-4 py-2">Jam</th>
                </tr>
              </thead>
              <tbody>
                {sortedSchedules.map((s) => (
                  <tr key={s.day} className="border-b border-slate-100">
                    <td className="px-4 py-2">{s.day}</td>
                    <td className="px-4 py-2">
                      {s.slots.length > 0 ? s.slots.join(", ") : "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* CTA: Buat Janji */}
          <Link
            to={`/janji/${doctor.id}`}
            state={fromSpeciality ? { fromSpeciality } : undefined}
            className="inline-flex w-full items-center justify-center rounded-lg bg-rsgm-teal px-4 py-2.5 text-white font-medium hover:bg-rsgm-tealDark focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-rsgm-teal"
          >
            Buat Janji
          </Link>
        </aside>

        {/* ---- Kanan ---- */}
        <main className="space-y-6">
          {/* Profil Dokter */}
          {doctor.bio && (
            <section className="rounded-xl2 ring-1 ring-slate-200 bg-white p-5">
              <h2 className="text-lg font-semibold text-slate-900 mb-2">
                Profil Dokter
              </h2>
              <p className="text-slate-700 leading-relaxed">{doctor.bio}</p>
            </section>
          )}

          {/* Riwayat Pendidikan (dipindah ke bawah Profil Dokter) */}
          <section className="rounded-xl2 overflow-hidden ring-1 ring-slate-200 bg-white">
            <div className="bg-slate-50 px-5 py-3 font-semibold text-slate-900">
              Riwayat Pendidikan
            </div>
            <ul className="divide-y divide-slate-200 text-slate-700">
              <li className="px-5 py-3">
                S1 Kedokteran Gigi — Universitas Airlangga
              </li>
              <li className="px-5 py-3">Profesi drg — Universitas Airlangga</li>
              <li className="px-5 py-3">
                Spesialis {doctor.speciality} — Universitas Indonesia
              </li>
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
}
