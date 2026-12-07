import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";

export default function BlogCard({ blog }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-[0_18px_45px_-22px_rgba(15,23,42,0.25)]">
      <Link
        href={`/blogs/${blog.id}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-100"
        aria-label={`Read ${blog.title}`}
      >
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-blue-600 px-3 py-1.5 text-[11px] font-bold text-white shadow-md">
          {blog.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-400">
          <span className="inline-flex items-center gap-2">
            <CalendarDays size={14} />
            {blog.date}
          </span>
          {blog.readTime && (
            <span className="inline-flex items-center gap-1.5">
              <Clock3 size={14} />
              {blog.readTime}
            </span>
          )}
        </div>

        <h3 className="text-lg font-extrabold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-blue-600">
          {blog.title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">
          {blog.description}
        </p>

        <Link
          href={`/blogs/${blog.id}`}
          className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-bold text-blue-600 transition-colors hover:text-blue-800"
        >
          Read More <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}
