"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Search } from "lucide-react";

const links = [
  ["Home", "/#home"],
  ["About", "/#about"],
  ["Blogs", "/#blogs"],
  ["Categories", "/#categories"],
  ["Contact", "/#contact"],
];

function SearchForm({ mobile = false }) {
  return (
    <form
      action="/search"
      method="GET"
      role="search"
      className={
        mobile
          ? "mt-4 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
          : "hidden w-52 items-center gap-2.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 transition focus-within:border-blue-300 focus-within:bg-white md:flex"
      }
    >
      <Search size={17} className="shrink-0 text-slate-400" />
      <input
        type="search"
        name="q"
        aria-label="Search blogs"
        placeholder="Search blogs..."
        className="w-full min-w-0 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
      />
      <button type="submit" className="sr-only">
        Search
      </button>
    </form>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <div className="container-custom">
        <div className="flex h-[76px] items-center justify-between gap-6">
          <Link href="/#home" className="flex shrink-0 items-center gap-2.5" aria-label="SoumikXpress home">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-extrabold text-white shadow-lg shadow-blue-600/20">
              S
            </span>
            <span className="text-[1.35rem] font-extrabold tracking-tight text-slate-950">
              Soumik<span className="text-blue-600">Xpress</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            {links.map(([name, href]) => (
              <Link
                key={name}
                href={href}
                className="text-sm font-semibold text-slate-600 transition-colors hover:text-blue-600"
              >
                {name}
              </Link>
            ))}
          </nav>

          <SearchForm />

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="rounded-xl p-2 text-slate-700 transition hover:bg-slate-100 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {open && (
          <div className="border-t border-slate-100 py-5 lg:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {links.map(([name, href]) => (
                <Link
                  key={name}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
                >
                  {name}
                </Link>
              ))}
            </nav>
            <SearchForm mobile />
          </div>
        )}
      </div>
    </header>
  );
}
