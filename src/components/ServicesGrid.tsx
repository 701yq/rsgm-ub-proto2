// src/components/ServicesGrid.tsx
import type { FC } from "react";
import { Link } from "react-router-dom";

const cards = [
  {
    title: "Layanan Spesialis Ortodonsia",
    img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop",
    spec: "ortodonsia",
  },
  {
    title: "Layanan Spesialis Periodonsia",
    img: "https://images.unsplash.com/photo-1550831107-1553da8c8464?q=80&w=800&auto=format&fit=crop",
    spec: "periodonsia",
  },
  {
    title: "Layanan Spesialis Bedah Mulut",
    img: "https://images.unsplash.com/photo-1587929124735-f57fee844891?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070",
    spec: "bedah-mulut",
  },
  {
    title: "Layanan Spesialis Konservasi Gigi",
    img: "https://images.unsplash.com/photo-1609918438269-9a4c5f8fe3a4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070",
    spec: "konservasi-gigi",
  },
  {
    title: "Layanan Dokter Gigi Umum",
    img: "https://images.unsplash.com/photo-1588776814546-daab30f310ce?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974",
    spec: "dokter-gigi-umum",
  },
];

const ServicesGrid: FC = () => {
  return (
    <section id="layanan" className="py-10 bg-rsgm-grayBg">
      <div className="container-w">
        <h2 className="section-title mb-2">Layanan</h2>
        <p className="mx-auto max-w-3xl text-center text-sm text-slate-600">
          RSGM UB adalah Rumah Sakit Gigi dan Mulut Universitas Brawijaya yang menjadi pusat layanan kesehatan gigi profesional
          dan rumah sakit pendidikan untuk mahasiswa Fakultas Kedokteran Gigi (FKG) UB.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {cards.map((c, i) => (
            <Link key={i} to={`/layanan/${c.spec}`} className="card hover:shadow-lg transition">
              <img src={c.img} alt={c.title} className="h-40 w-full object-cover" />
              <div className="p-4">
                <div className="font-medium">{c.title}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
