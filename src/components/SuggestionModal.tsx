// src/components/SuggestionModal.tsx
import type { FC, FormEvent } from "react";
import { useEffect, useRef, useState } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
}

type Kind = "Saran" | "Masukan" | "Keluhan";
const MAX = 800;

const SuggestionModal: FC<Props> = ({ open, onClose }) => {
  // ===== form state
  const [kind, setKind] = useState<Kind>("Saran");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [consent, setConsent] = useState(false);

  // ui state
  const [sent, setSent] = useState(false);
  const [touched, setTouched] = useState(false);

  // reset saat modal dibuka lagi
  useEffect(() => {
    if (open) {
      setKind("Saran");
      setMessage("");
      setName("");
      setContact("");
      setConsent(false);
      setSent(false);
      setTouched(false);
    }
  }, [open]);

  // esk & backdrop
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  function onBackdrop(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) onClose();
  }

  const remaining = Math.max(0, MAX - message.length);
  const validMessage = message.trim().length >= 10;
  const canSend = validMessage && consent;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!canSend) return;

    // TODO: ganti dengan fetch() ke backend jika sudah siap.
    setTimeout(() => {
      setSent(true);
    }, 250);
  }

  function writeAgain() {
    setSent(false);
    setMessage("");
    setConsent(false);
    setTouched(false);
    // fokuskan ke textarea agar cepat menulis lagi
    setTimeout(() => {
      (document.getElementById("suggest-message") as HTMLTextAreaElement)?.focus();
    }, 0);
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onMouseDown={onBackdrop}
      role="dialog"
      aria-modal="true"
    >
      <div
        ref={panelRef}
        className="w-full max-w-2xl rounded-2xl bg-white shadow-xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b px-6 pt-5 pb-4">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                Kirim Saran / Masukan
              </h3>
              {!sent && (
                <p className="mt-1 text-sm text-slate-600">
                  Bantu kami meningkatkan layanan RSGM UB. Pesan minimal 10 karakter.
                </p>
              )}
            </div>
            <button
              onClick={onClose}
              aria-label="Tutup"
              className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Body */}
        {!sent ? (
          <form className="px-6 py-5" onSubmit={handleSubmit}>
            <div className="grid gap-4">
              {/* Jenis */}
              <div>
                <label className="block text-sm mb-1">Jenis Masukan</label>
                <select
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-rsgm-teal"
                  value={kind}
                  onChange={(e) => setKind(e.target.value as Kind)}
                >
                  <option>Saran</option>
                  <option>Masukan</option>
                  <option>Keluhan</option>
                </select>
              </div>

              {/* Pesan */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-sm mb-1">
                    Pesan <span className="text-rose-600">*</span>
                  </label>
                  <span className="text-xs text-slate-500">{remaining} karakter</span>
                </div>
                <textarea
                  id="suggest-message"
                  className={`h-28 w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 ${
                    touched && !validMessage
                      ? "border-rose-400 focus:ring-rose-200"
                      : "border-slate-300 focus:ring-rsgm-teal"
                  }`}
                  maxLength={MAX}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onBlur={() => setTouched(true)}
                  placeholder="Tulis saran/masukan Anda… (min. 10 karakter)"
                  aria-invalid={touched && !validMessage}
                  aria-describedby="msg-help"
                  required
                />
                {touched && !validMessage && (
                  <p id="msg-help" className="mt-1 text-xs text-rose-600">
                    Pesan terlalu singkat. Mohon jelaskan minimal 10 karakter.
                  </p>
                )}
              </div>

              {/* Nama & Kontak */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm mb-1">Nama (opsional)</label>
                  <input
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-rsgm-teal"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama Anda"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-1">
                    Kontak (email/WA, opsional)
                  </label>
                  <input
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-rsgm-teal"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="email atau nomor WA"
                  />
                </div>
              </div>

              {/* Consent */}
              <label className="mt-1 flex items-start gap-2 text-sm">
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                <span>
                  Saya menyetujui pengolahan data untuk tindak lanjut masukan ini.
                </span>
              </label>
            </div>

            {/* Footer actions */}
            <div className="mt-6 flex items-center justify-end gap-2 border-t pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50"
              >
                Tutup
              </button>
              <button
                type="submit"
                disabled={!canSend}
                className={`rounded-lg px-4 py-2 text-white ${
                  canSend
                    ? "bg-rsgm-teal hover:bg-rsgm-tealDark"
                    : "bg-slate-300 cursor-not-allowed"
                }`}
              >
                Kirim
              </button>
            </div>
          </form>
        ) : (
          // SUCCESS VIEW
          <div className="px-8 py-10 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              ✓
            </div>
            <h4 className="text-lg font-semibold mb-1">Saran Anda sudah kami terima</h4>
            <p className="mx-auto max-w-md text-slate-600 text-sm">
              Terima kasih atas waktu dan masukannya. Tim kami akan meninjau dan
              menindaklanjuti bila diperlukan.
            </p>

            <div className="mt-6 flex items-center justify-center gap-2">
              <button
                onClick={writeAgain}
                className="rounded-lg border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50"
              >
                Tulis lagi
              </button>
              <button
                onClick={onClose}
                className="rounded-lg bg-rsgm-teal px-4 py-2 text-white hover:bg-rsgm-tealDark"
              >
                Tutup
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SuggestionModal;
