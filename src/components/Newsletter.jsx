"use client";

import { Send, Mail } from "lucide-react";

export default function Newsletter() {
  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Thanks for subscribing!");
    event.currentTarget.reset();
  };

  return (
    <section id="newsletter" className="bg-white py-16 sm:py-20">
      <div className="container-custom">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-700 via-blue-700 to-indigo-800 px-6 py-14 text-center shadow-[0_24px_60px_-28px_rgba(37,99,235,0.55)] sm:px-12 sm:py-16 lg:px-16">
          <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 -z-10 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl" />

          <div className="mx-auto max-w-2xl">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/15 text-white shadow-inner">
              <Mail size={26} />
            </div>

            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-100">
              Stay Connected
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
              Never Miss an Update.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
              Subscribe to our newsletter and receive the latest articles,
              technology insights and useful knowledge directly in your inbox.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                placeholder="Enter your email address"
                aria-label="Email address"
                className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white px-5 py-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4 focus:ring-white/25"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-4 text-sm font-bold text-white transition hover:bg-black focus:outline-none focus:ring-4 focus:ring-white/25"
              >
                Subscribe <Send size={16} />
              </button>
            </form>

            <p className="mt-4 text-xs text-blue-100/80">
              No spam. Just valuable content.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
