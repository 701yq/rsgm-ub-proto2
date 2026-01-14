// src/pages/DoctorsBySpeciality.tsx
import { Link, useParams } from "react-router-dom";
import { DOCTORS } from "../data/doctors";
import type { Doctor } from "../types";
import Breadcrumbs from "../components/Breadcrumbs";

const SPEC_LABEL: Record<string, string> = {
  "ortodonsia": "Dokter Gigi Spesialis Ortodonsia",
  "periodonsia": "Dokter Gigi Spesialis Periodonsia",
  "bedah-mulut": "Dokter Gigi Spesialis Bedah Mulut",
  "konservasi-gigi": "Dokter Gigi Spesialis Konservasi Gigi",
  "dokter-gigi-umum": "Dokter Gigi Umum",
};

const SPEC_VALUE: Record<string, Doctor["speciality"]> = {
  "ortodonsia": "Ortodontia",
  "periodonsia": "Periodonsia",
  "bedah-mulut": "Bedah Mulut",
  "konservasi-gigi": "Konservasi Gigi",
  "dokter-gigi-umum": "Dokter Gigi Umum",
};

export default function DoctorsBySpeciality() {
  const { spec = "" } = useParams();
  const label = SPEC_LABEL[spec] ?? "Dokter Gigi";
  const speciality = SPEC_VALUE[spec];

  const items = [
    { label: "Beranda", to: "/" },
    { label },
  ];

  const doctors = DOCTORS.filter((d) => !speciality || d.speciality === speciality);

  return (
    <div className="container-w py-8">
      <div className="mb-4">
        <Breadcrumbs items={items} />
      </div>

      <h1 className="text-2xl font-semibold text-rsgm-teal mb-1">
        Cari Dokter Gigi – {label}
      </h1>
      <p className="text-sm text-slate-600 mb-6">
        Pilih dokter sesuai kebutuhan Anda. Bisa langsung buat janji atau lihat profil terlebih dahulu.
      </p>

      <div className="space-y-6">
        {doctors.map((d) => (
          <div key={d.id} className="rounded-xl2 border border-slate-200 p-4 shadow-sm bg-white">
            <div className="flex gap-4 items-start">
              <img src={d.photo} alt={d.name} className="w-24 h-24 object-cover rounded-xl2" />

              <div className="flex-1 min-w-0">
                <div className="font-semibold text-lg">{d.name}</div>
                <div className="text-sm text-slate-600">{d.degree}</div>
                <div className="mt-2 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">
                  {d.speciality === "Dokter Gigi Umum" ? d.speciality : d.speciality}
                </div>

                {/* Jadwal ringkas */}
                <div className="mt-3 overflow-x-auto">
                  <table className="min-w-[520px] w-full text-sm border border-slate-200 rounded-xl2 overflow-hidden">
                    <thead className="bg-slate-50">
                      <tr>
                        {["Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"].map((h) => (
                          <th key={h} className="px-3 py-2 text-left">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        {["Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"].map((day) => {
                          const sc = d.schedules.find((s) => s.day === day as any);
                          return (
                            <td key={day} className="px-3 py-2">
                              {sc ? sc.slots.join(", ") : "–"}
                            </td>
                          );
                        })}
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Aksi */}
                <div className="mt-4 flex gap-2">
                  <Link
                    to={`/janji/${d.id}`}
                    state={{ fromSpeciality: { slug: spec, label } }}
                    className="rounded-lg bg-rsgm-teal px-4 py-2 text-white text-sm hover:bg-rsgm-tealDark"
                  >
                    Buat Janji
                  </Link>
                  <Link
                    to={`/dokter/${d.id}`}
                    state={{ fromSpeciality: { slug: spec, label } }}
                    className="rounded-lg bg-slate-200 px-4 py-2 text-slate-800 text-sm hover:bg-slate-300"
                  >
                    Lihat Profil
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        {doctors.length === 0 && (
          <div className="text-slate-600">Belum ada dokter pada spesialis ini.</div>
        )}
      </div>
    </div>
  );
}
