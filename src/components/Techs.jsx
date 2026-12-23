import { techs } from "../assets/data/techs";

export default function Techs() {
  return (
    <section className="mb-7">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 text-center">
        Tech Stack
      </h2>
      <div className="flex flex-wrap justify-center gap-2">
        {techs.map((tech) => (
          <TechBadge key={tech} techName={tech} />
        ))}
      </div>
    </section>
  );
}

function TechBadge({ techName }) {
  return (
    <span className="px-3 py-1.5 text-xs font-medium bg-slate-50 text-slate-700 border border-slate-200/80 rounded-full hover:bg-slate-100 transition">
      {techName}
    </span>
  );
}
