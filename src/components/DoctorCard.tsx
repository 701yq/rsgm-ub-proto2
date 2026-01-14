import type { FC } from "react";
import type { Doctor } from "../types";
import { Link } from "react-router-dom";

const FALLBACK_IMG = "/react.svg";

const DoctorCard: FC<{ doctor: Doctor }> = ({ doctor }) => {
  return (
    <article className="card overflow-hidden">
      <img
        src={doctor.photo}
        alt={doctor.name}
        className="h-44 w-full object-cover"
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={(e) => {
          const t = e.currentTarget as HTMLImageElement;
          if (t.src !== FALLBACK_IMG) t.src = FALLBACK_IMG;
        }}
      />
      <div className="p-4">
        <h3 className="font-semibold text-slate-900">{doctor.name}</h3>
        <p className="text-sm text-slate-600">{doctor.degree}</p>

        <div className="mt-3 flex items-center justify-between">
          <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">
            {doctor.speciality}
          </span>

          <Link
            to={`/dokter/${doctor.id}`}
            className="rounded-lg bg-rsgm-teal px-3 py-2 text-xs font-medium text-white hover:bg-rsgm-tealDark"
          >
            Buat Janji
          </Link>
        </div>
      </div>
    </article>
  );
};

export default DoctorCard;
