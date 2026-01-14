import type { FC } from "react";

const Footer: FC = () => {
  return (
    <footer className="bg-rsgm-blue text-white mt-10">
      <div className="container-w grid md:grid-cols-3 gap-8 py-10">
        <div>
          <div className="font-semibold">RSGM</div>
          <div className="text-sm opacity-90 mt-2">
            Copyright © 2025 RSGM UB | All Rights Reserved
          </div>
        </div>

        <div>
          <div className="font-semibold mb-2">Alamat</div>
          <div className="text-sm opacity-90">
            Jl. Veteran No.16a, Ketawanggede, Kec. Lowokwaru, Kota Malang, Jawa Timur 65145
          </div>
        </div>

        <div>
          <div className="font-semibold mb-2">Kontak & Jam Layanan Publik</div>
          <div className="text-sm opacity-90">📱 +62 822–2167–4202</div>
          <div className="text-sm opacity-90">✉️ fkg@ub.ac.id</div>
          <div className="text-sm opacity-90 mt-2">Senin – Sabtu | 07:00–20:00</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
