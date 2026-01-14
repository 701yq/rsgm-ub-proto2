// src/pages/AppointmentForm.tsx
import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { useLocation, useParams } from "react-router-dom";
import { DOCTORS } from "../data/doctors";
import type { Schedule } from "../types";
import Breadcrumbs from "../components/Breadcrumbs";

/* ================= Helpers ================= */
type Gender = "Laki-laki" | "Perempuan";

const ID_DAYS = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const ID_MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

function pad2(n: number) {
  return n.toString().padStart(2, "0");
}
function localISO(date: Date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}
function formatDateIndo(d: Date) {
  return `${ID_DAYS[d.getDay()]}, ${d.getDate()} ${ID_MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}
function parseRangeToMinutes(range: string): [number, number] {
  const [a, b] = range.split("-").map((s) => s.trim());
  const [sh, sm] = a.split(".").map(Number);
  const [eh, em] = b.split(".").map(Number);
  return [sh * 60 + sm, eh * 60 + em];
}
function minutesToHHmm(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${pad2(h)}.${pad2(m)}`;
}
function getCurrentMonthMatchingDates(allowedDays: string[]) {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  const last = new Date(y, m + 1, 0).getDate();
  const res: { iso: string; label: string; dayName: string; date: Date }[] = [];
  for (let d = 1; d <= last; d++) {
    const dt = new Date(y, m, d);
    const dn = ID_DAYS[dt.getDay()];
    if (allowedDays.includes(dn)) {
      res.push({ iso: localISO(dt), label: formatDateIndo(dt), dayName: dn, date: dt });
    }
  }
  return res;
}

/* ================== Ikon kecil ================== */
const IconCalendar = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M7 2a1 1 0 011 1v1h8V3a1 1 0 112 0v1h1.5A2.5 2.5 0 0122 6.5v13A2.5 2.5 0 0119.5 22h-15A2.5 2.5 0 012 19.5v-13A2.5 2.5 0 014.5 4H6V3a1 1 0 011-1zm12 6H5v11.5c0 .28.22.5.5.5h15c.28 0 .5-.22.5-.5V8z" />
  </svg>
);
const IconClock = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2a10 10 0 1010 10A10.011 10.011 0 0012 2zm.75 5a.75.75 0 00-1.5 0v5.25c0 .2.079.39.22.53l3 3a.75.75 0 101.06-1.06l-2.78-2.78V7z" />
  </svg>
);
const IconInfo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2a10 10 0 1010 10A10.011 10.011 0 0012 2zm.75 6.5a.75.75 0 10-1.5 0 .75.75 0 001.5 0zM11 11a1 1 0 000 2h1v4h-1a1 1 0 000 2h3a1 1 0 000-2h-1v-5a1 1 0 00-1-1z" />
  </svg>
);

/* ================= Modal ================= */
function Modal({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-4xl rounded-2xl bg-white">
        <div className="flex justify-end p-3">
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-700"
            aria-label="close"
          >
            ✕
          </button>
        </div>
        <div className="px-6 pb-6">{children}</div>
      </div>
    </div>
  );
}

/* ================= Page ================= */
export default function AppointmentForm() {
  const { id } = useParams();
  const location = useLocation();
  const fromSpeciality = (location.state as any)?.fromSpeciality as
    | { slug: string; label: string }
    | undefined;

  const doctor = DOCTORS.find((d) => d.id === id);

  // data pasien
  const [name, setName] = useState("");
  const [nik, setNik] = useState("");
  const [birthDay, setBirthDay] = useState<number>(1);
  const [birthMonth, setBirthMonth] = useState<number>(0);
  const [birthYear, setBirthYear] = useState<number>(2000);
  const [gender, setGender] = useState<Gender>("Laki-laki");
  const [phone, setPhone] = useState("");
  const [complaint, setComplaint] = useState("");

  // kunjungan
  const [selectedVisitDateISO, setSelectedVisitDateISO] = useState<string>("");
  const [selectedSlot, setSelectedSlot] = useState<string>("");

  // modal
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // ======= breadcrumbs (menyertakan nama dokter) =======
  const breadcrumbItems = useMemo(() => {
    const items: { label: string; to?: string }[] = [{ label: "Beranda", to: "/" }];
    if (fromSpeciality) {
      items.push({ label: fromSpeciality.label, to: `/layanan/${fromSpeciality.slug}` });
    }
    if (doctor) {
      items.push({ label: doctor.name, to: `/dokter/${doctor.id}` });
    }
    items.push({ label: "Buat Janji" });
    return items;
  }, [fromSpeciality, doctor]);

  const currentMonthLabel = useMemo(() => {
    const t = new Date();
    return `${ID_MONTHS[t.getMonth()]} ${t.getFullYear()}`;
  }, []);

  const visitDateOptions = useMemo(() => {
    if (!doctor) return [];
    const allowedDays = doctor.schedules.map((s) => s.day);
    return getCurrentMonthMatchingDates(allowedDays);
  }, [doctor]);

  const scheduleForSelectedDate: Schedule | undefined = useMemo(() => {
    if (!doctor || !selectedVisitDateISO) return undefined;
    const opt = visitDateOptions.find((v) => v.iso === selectedVisitDateISO);
    if (!opt) return undefined;
    return doctor.schedules.find((s) => s.day === opt.dayName);
  }, [doctor, selectedVisitDateISO, visitDateOptions]);

  if (!doctor) {
    return (
      <div className="container-w py-10">
        <Breadcrumbs items={[{ label: "Beranda", to: "/" }, { label: "Buat Janji" }]} />
        <p className="text-slate-600 mt-4">Dokter tidak ditemukan.</p>
      </div>
    );
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!selectedVisitDateISO || !selectedSlot) return;
    setShowConfirm(true);
  }

  const queueNumber = useMemo(() => {
    if (!selectedSlot) return "A.01";
    const [start, end] = parseRangeToMinutes(selectedSlot);
    const capacity = Math.max(1, Math.floor((end - start) / 30));
    const n = Math.floor(Math.random() * capacity) + 1;
    return `A.${n.toString().padStart(2, "0")}`;
  }, [selectedSlot]);

  const recommendedTime = useMemo(() => {
    if (!selectedSlot) return "";
    const n = Number(queueNumber.split(".")[1]);
    const [start, end] = parseRangeToMinutes(selectedSlot);
    const capacity = Math.max(1, Math.floor((end - start) / 30));
    const clamped = Math.min(n, capacity);
    const minutes = start + (clamped - 1) * 30;
    return minutesToHHmm(minutes);
  }, [queueNumber, selectedSlot]);

  const birthDays = Array.from({ length: 31 }, (_, i) => i + 1);
  const birthYears = Array.from({ length: 90 }, (_, i) => new Date().getFullYear() - i);

  const selectedVisitLabel =
    visitDateOptions.find((v) => v.iso === selectedVisitDateISO)?.label ?? "";

  return (
    <div className="container-w py-8">
      {/* Breadcrumbs */}
      <div className="mb-4">
        <Breadcrumbs items={breadcrumbItems} />
      </div>

      <h1 className="text-2xl font-semibold text-rsgm-teal mb-1">Buat Janji</h1>
      <p className="text-sm text-slate-600 mb-6">{doctor.name}</p>

      <form onSubmit={submit} className="grid md:grid-cols-2 gap-6">
        {/* kiri */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-700 mb-1">
              Nama Lengkap <span className="text-rose-600">*</span>
            </label>
            <input
              className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-rsgm-teal"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm text-slate-700 mb-1">
              Nomor Identitas (NIK) <span className="text-rose-600">*</span>
            </label>
            <input
              className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-rsgm-teal"
              value={nik}
              onChange={(e) => setNik(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm text-slate-700 mb-1">Tanggal Lahir</label>
            <div className="grid grid-cols-3 gap-3">
              <select
                className="rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-rsgm-teal"
                value={birthDay}
                onChange={(e) => setBirthDay(Number(e.target.value))}
              >
                {birthDays.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>

              <select
                className="rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-rsgm-teal"
                value={birthMonth}
                onChange={(e) => setBirthMonth(Number(e.target.value))}
              >
                {ID_MONTHS.map((m, i) => (
                  <option key={m} value={i}>
                    {m}
                  </option>
                ))}
              </select>

              <select
                className="rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-rsgm-teal"
                value={birthYear}
                onChange={(e) => setBirthYear(Number(e.target.value))}
              >
                {birthYears.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm text-slate-700 mb-1">Jenis Kelamin</label>
            <select
              className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-rsgm-teal"
              value={gender}
              onChange={(e) => setGender(e.target.value as Gender)}
            >
              <option>Laki-laki</option>
              <option>Perempuan</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-slate-700 mb-1">
              Nomor Telepon/HP <span className="text-rose-600">*</span>
            </label>
            <input
              className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-rsgm-teal"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>
        </div>

        {/* kanan */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-700 mb-1">
              Keluhan <span className="text-rose-600">*</span>
            </label>
            <textarea
              className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-rsgm-teal h-28"
              value={complaint}
              onChange={(e) => setComplaint(e.target.value)}
              placeholder="cth: nyeri gigi…"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-slate-700 mb-1">
              Pilih Hari Praktik ({currentMonthLabel}) <span className="text-rose-600">*</span>
            </label>
            <select
              className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-rsgm-teal"
              value={selectedVisitDateISO}
              onChange={(e) => {
                setSelectedVisitDateISO(e.target.value);
                setSelectedSlot("");
              }}
              required
            >
              <option value="" disabled>
                -- pilih hari --
              </option>
              {visitDateOptions.map((opt) => (
                <option key={opt.iso} value={opt.iso}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm text-slate-700 mb-1">
              Pilih Jam <span className="text-rose-600">*</span>
            </label>
            <select
              className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-rsgm-teal"
              value={selectedSlot}
              onChange={(e) => setSelectedSlot(e.target.value)}
              required
            >
              <option value="" disabled>
                -- pilih jam --
              </option>
              {scheduleForSelectedDate ? (
                scheduleForSelectedDate.slots.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))
              ) : (
                <option value="" disabled>
                  Tidak ada jadwal pada hari ini
                </option>
              )}
            </select>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="rounded-lg bg-rsgm-teal px-5 py-2.5 text-white font-medium hover:bg-rsgm-tealDark"
            >
              Buat Janji
            </button>
          </div>
        </div>
      </form>

      {/* =============== MODAL KONFIRMASI (baru) =============== */}
      <Modal open={showConfirm} onClose={() => setShowConfirm(false)}>
        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-5">
          <img
            src={doctor.photo}
            alt={doctor.name}
            className="w-full h-52 object-cover rounded-xl2"
          />
          <div>
            <h3 className="text-xl font-semibold text-slate-900">
              Konfirmasi Janji dengan {doctor.name}
            </h3>

            <div className="mt-3 space-y-1 text-slate-700">
              <div className="flex items-center gap-2">
                <IconCalendar className="w-4 h-4 text-slate-500" />
                <span>{selectedVisitLabel}</span>
              </div>
              <div className="flex items-center gap-2">
                <IconClock className="w-4 h-4 text-slate-500" />
                <span>{selectedSlot}</span>
              </div>
            </div>

            <div className="mt-3">
              <span className="inline-flex items-center rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-sm font-medium">
                Nomor Antrian: {queueNumber}
              </span>
            </div>

            <p className="mt-2 text-sm text-slate-600 flex items-start gap-2">
              <IconInfo className="w-4 h-4 mt-0.5 text-slate-400" />
              Rekomendasi datang: {selectedVisitLabel}, pukul {recommendedTime}
            </p>

            <div className="mt-6 flex justify-end gap-2">
              <button
                className="rounded-lg px-4 py-2 text-slate-700 border border-slate-300 hover:bg-slate-50"
                onClick={() => setShowConfirm(false)}
              >
                Batalkan
              </button>
              <button
                className="rounded-lg bg-rsgm-teal px-4 py-2 text-white hover:bg-rsgm-tealDark"
                onClick={() => {
                  setShowConfirm(false);
                  setShowSuccess(true);
                }}
              >
                Konfirmasi
              </button>
            </div>
          </div>
        </div>
      </Modal>

      {/* =============== MODAL SUKSES (rapi) =============== */}
      <Modal open={showSuccess} onClose={() => setShowSuccess(false)}>
        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6">
          <img
            src={doctor.photo}
            alt={doctor.name}
            className="w-full h-52 object-cover rounded-xl2"
          />
          <div>
            <h3 className="text-xl font-semibold mb-3">Janji Berhasil Dibuat</h3>

            <div className="rounded-xl2 bg-slate-50 border border-slate-200 p-4 text-sm">
              <dl className="divide-y">
                <div className="flex items-start gap-4 py-2">
                  <dt className="w-40 text-slate-600">Pasien</dt>
                  <dd className="font-medium">{name || "-"}</dd>
                </div>
                <div className="flex items-start gap-4 py-2">
                  <dt className="w-40 text-slate-600">Tanggal Lahir</dt>
                  <dd>
                    {pad2(birthDay)} {ID_MONTHS[birthMonth]} {birthYear}
                  </dd>
                </div>
                <div className="flex items-start gap-4 py-2">
                  <dt className="w-40 text-slate-600">Dokter</dt>
                  <dd>{doctor.name}</dd>
                </div>
                <div className="flex items-start gap-4 py-2">
                  <dt className="w-40 text-slate-600">Waktu</dt>
                  <dd>
                    {selectedVisitLabel}, {selectedSlot}
                  </dd>
                </div>
                <div className="flex items-start gap-4 py-2">
                  <dt className="w-40 text-slate-600">Nomor Antrian</dt>
                  <dd className="font-semibold">{queueNumber}</dd>
                </div>
                <div className="flex items-start gap-4 py-2">
                  <dt className="w-40 text-slate-600">Rekomendasi Datang</dt>
                  <dd>
                    {selectedVisitLabel}, pukul {recommendedTime}
                  </dd>
                </div>
              </dl>
            </div>

            <p className="text-slate-700 text-sm mt-4">
              <span className="font-medium">PENTING:</span> Harap datang 15 menit sebelum waktu
              perjanjian untuk proses verifikasi data dan administrasi.
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );
}
