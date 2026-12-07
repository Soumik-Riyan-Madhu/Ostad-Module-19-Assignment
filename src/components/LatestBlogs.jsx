import Link from "next/link";
import { ArrowRight } from "lucide-react";
import blogs from "@/data/blogs";
import BlogCard from "@/components/BlogCard";

export default function LatestBlogs() {
  return (
    <section id="blogs" className="bg-slate-50 py-20 sm:py-24">
      <div className="container-custom">
        <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
              Our Latest Articles
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Explore Our <span className="text-blue-600">Blogs.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              Discover useful insights, fresh ideas and valuable knowledge
              from our latest articles.
            </p>
          </div>

          <Link
            href="#categories"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-blue-600 transition-all hover:gap-3 hover:text-blue-800"
          >
            View All Articles <ArrowRight size={18} />
          </Link>
        </div>

        <div
          id="categories"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 xl:gap-6"
        >
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </div>
    </section>
  );
}
