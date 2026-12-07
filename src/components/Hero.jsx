import Link from "next/link";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50"
    >
      <div className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-blue-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-indigo-100/60 blur-3xl" />

      <div className="container-custom relative">
        <div className="grid items-center gap-16 py-20 sm:py-24 lg:min-h-[610px] lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:py-24">
          <div id="about" className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-bold text-blue-700 shadow-sm sm:text-sm">
              <Sparkles size={15} />
              Explore Ideas. Expand Your Mind.
            </div>

            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
              Welcome to SoumikXpress
            </p>

            <h1 className="text-5xl font-black leading-[1.08] tracking-[-0.045em] text-slate-950 sm:text-6xl lg:text-[4.5rem] xl:text-[5rem]">
              Read.
              <span className="text-blue-600"> Learn.</span>
              <br />
              Grow.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Discover fresh ideas, explore technology, learn programming and
              stay updated with knowledge that inspires your growth.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="#blogs"
                className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl"
              >
                Explore Blogs <ArrowRight size={18} />
              </Link>
              <Link
                href="#newsletter"
                className="inline-flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-bold text-slate-700 transition hover:text-blue-600"
              >
                <BookOpen size={19} /> Discover More
              </Link>
            </div>

            <div className="mt-12 border-l-2 border-blue-500 pl-4">
              <p className="text-sm font-bold text-slate-900">Knowledge First.</p>
              <p className="mt-1 text-sm text-slate-500">Ideas That Matter.</p>
            </div>
          </div>

          <div className="flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px] rounded-[2rem] border border-white/90 bg-white/80 p-7 shadow-[0_28px_80px_-32px_rgba(30,64,175,0.28)] backdrop-blur sm:p-9">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-blue-600">
                  Knowledge Hub
                </p>
                <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                  Think Deeper.
                </h2>
              </div>

              <div className="flex justify-center py-12 sm:py-14">
                <div className="relative flex h-44 w-44 rotate-6 items-center justify-center rounded-[2.3rem] bg-gradient-to-br from-blue-500 to-indigo-700 shadow-2xl shadow-blue-700/25 sm:h-52 sm:w-52">
                  <BookOpen size={94} className="-rotate-6 text-white" strokeWidth={1.35} />
                  <span className="absolute -right-5 -top-5 rounded-2xl bg-white p-3 text-2xl shadow-lg">💡</span>
                  <span className="absolute -bottom-5 -left-5 rounded-2xl bg-white p-3 text-2xl shadow-lg">🚀</span>
                </div>
              </div>

              <div className="rounded-2xl bg-blue-50/90 p-4">
                <p className="text-sm font-extrabold text-slate-900">
                  Think Deeper, Learn Smarter.
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Your journey to knowledge starts here.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
