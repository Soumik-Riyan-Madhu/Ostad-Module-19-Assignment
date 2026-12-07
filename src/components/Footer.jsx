import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

const quickLinks = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Blogs", "#blogs"],
  ["Categories", "#categories"],
  ["Contact", "#contact"],
];

const categories = ["Technology", "Programming", "Science", "Productivity"];

export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-950 text-slate-300">
      <div className="container-custom pb-8 pt-14 sm:pt-16">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.9fr_1.2fr] lg:gap-12">
          <div>
            <Link href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-extrabold text-white">
                S
              </span>
              <span className="text-2xl font-extrabold tracking-tight text-white">
                Soumik<span className="text-blue-500">Xpress</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              A space for curious minds. Explore technology, programming and
              ideas that inspire you to think deeper and learn smarter.
            </p>
            <div className="mt-6 flex gap-2.5">
              {[
                ["Facebook", "https://facebook.com", "f"],
                ["Instagram", "https://instagram.com", "IG"],
                ["LinkedIn", "https://linkedin.com", "in"],
                ["GitHub", "https://github.com", "GH"],
              ].map(([name, url, label]) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[11px] font-bold text-slate-200 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold text-white">Quick Links</h3>
            <ul className="space-y-3.5">
              {quickLinks.map(([name, href]) => (
                <li key={name}>
                  <a
                    href={href}
                    className="text-sm text-slate-400 transition-colors hover:text-blue-400"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold text-white">Categories</h3>
            <ul className="space-y-3.5">
              {categories.map((category) => (
                <li key={category}>
                  <a
                    href="#categories"
                    className="text-sm text-slate-400 transition-colors hover:text-blue-400"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold text-white">Get in Touch</h3>
            <p className="max-w-sm text-sm leading-7 text-slate-400">
              Have a question, suggestion or collaboration idea? We would love
              to hear from you.
            </p>
            <a
              href="mailto:hello@soumikxpress.com"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300"
            >
              <Mail size={16} />
              Contact Us
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-slate-500">
            © 2026 SoumikXpress. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            Think Deeper. Learn Smarter.
          </p>
        </div>
      </div>
    </footer>
  );
}
