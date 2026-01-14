import React, { useMemo, useState } from "react";
import Modal from "./Modal";

type Props = { open: boolean; onClose: () => void };

const MIN = 10;
const MAX = 800;

export default function FeedbackModal({ open, onClose }: Props) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [kind, setKind] = useState<"Saran" | "Keluhan" | "Apresiasi">("Saran");
  const [msg, setMsg] = useState("");
  const [agree, setAgree] = useState(true);
  const [sent, setSent] = useState(false);

  const left = MAX - msg.length;
  const canSend = useMemo(() => msg.trim().length >= MIN && agree, [msg, agree]);

  const reset = () => {
    setName(""); setContact(""); setKind("Saran"); setMsg(""); setAgree(true); setSent(false);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSend) return;
    // TODO: kirim ke API di sini
    setTimeout(() => setSent(true), 250);
  };

  const closeAll = () => {
    reset();
    onClose();
  };

  if (!open) return null;

  return (
    <Modal
      open={open}
      onClose={closeAll}
      title={sent ? "Terima kasih!" : "Kirim Saran / Masukan"}
      size="sm"
      footer={
        !sent && (
          <div className="flex justify-end gap-2">
            <button onClick={closeAll} className="px-4 py-2 rounded-lg border">Tutup</button>
            <button
              onClick={submit}
              disabled={!canSend}
              className={`px-4 py-2 rounded-lg text-white ${canSend ? "bg-rsgm-teal hover:bg-rsgm-tealDark" : "bg-slate-300 cursor-not-allowed"}`}
            >
              Kirim
            </button>
          </div>
        )
      }
    >
      {sent ? (
        <div className="space-y-3">
          <p className="text-slate-700">
            Saran Anda sudah kami terima. Terima kasih telah membantu kami meningkatkan layanan.
          </p>
          <p className="text-sm text-slate-500">Nomor referensi akan dikirim ke kontak (jika diisi).</p>
          <button onClick={closeAll} className="px-4 py-2 rounded-lg bg-rsgm-teal text-white">Oke</button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <label className="block text-sm">
            <span className="text-slate-700">Jenis Masukan</span>
            <select
              value={kind}
              onChange={(e) => setKind(e.target.value as any)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-rsgm-teal"
            >
              <option>Saran</option>
              <option>Keluhan</option>
              <option>Apresiasi</option>
            </select>
          </label>

          <label className="block text-sm">
            <span className="text-slate-700">Pesan <span className="text-rose-600">*</span></span>
            <textarea
              value={msg}
              onChange={(e) => setMsg(e.target.value.slice(0, MAX))}
              className="mt-1 h-32 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-rsgm-teal"
              placeholder="Tulis masukan Anda secara spesifik (min. 10 karakter)…"
            />
            <div className="mt-1 text-xs text-slate-500">{Math.max(0, left)} karakter tersisa</div>
          </label>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label className="block text-sm">
              <span className="text-slate-700">Nama (opsional)</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-rsgm-teal"
              />
            </label>
            <label className="block text-sm">
              <span className="text-slate-700">Kontak (email/WA, opsional)</span>
              <input
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="contoh: 08xxxx / nama@domain.com"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-rsgm-teal"
              />
            </label>
          </div>

          <label className="inline-flex items-start gap-2 text-sm">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1" />
            <span className="text-slate-700">Saya menyetujui pengolahan data untuk tindak lanjut masukan ini.</span>
          </label>
        </form>
      )}
    </Modal>
  );
}
