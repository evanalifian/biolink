import { TbWorld } from "react-icons/tb";
import { MdArrowOutward } from "react-icons/md";

export default function Portfolio() {
  return (
    <section className="mb-7">
      <a
        href="https://evanalifian.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between p-4 rounded-2xl bg-slate-900 text-white hover:bg-slate-800 transition-all duration-200 shadow-sm"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
            <TbWorld />
          </div>
          <div>
            <p className="text-sm font-semibold leading-tight">
              Visit My Portfolio
            </p>
            <p className="text-xs text-slate-300 mt-0.5">
              evanalifian.vercel.app
            </p>
          </div>
        </div>

        <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
          <MdArrowOutward />
        </span>
      </a>
    </section>
  );
}
