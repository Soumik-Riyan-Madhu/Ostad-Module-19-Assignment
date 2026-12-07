import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import blogs from "@/data/blogs";

export function generateStaticParams() {
  return blogs.map((blog) => ({
    id: String(blog.id),
  }));
}

export default async function BlogDetailsPage({ params }) {
  const { id } = await params;
  const blog = blogs.find((item) => String(item.id) === id);

  if (!blog) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50 pb-20">
        <article className="container-custom pt-8 sm:pt-12">
          <Link
            href="/#blogs"
            className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 transition hover:text-blue-800"
          >
            <ArrowLeft size={17} />
            Back to all blogs
          </Link>

          <div className="mx-auto mt-8 max-w-4xl">
            <div className="mb-5 inline-flex rounded-full bg-blue-100 px-4 py-2 text-xs font-bold text-blue-700">
              {blog.category}
            </div>

            <h1 className="text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              {blog.title}
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
              {blog.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2">
                <CalendarDays size={16} />
                {blog.date}
              </span>
              {blog.readTime && (
                <span className="inline-flex items-center gap-2">
                  <Clock3 size={16} />
                  {blog.readTime}
                </span>
              )}
            </div>

            <div className="relative mt-9 aspect-[16/9] overflow-hidden rounded-2xl bg-slate-200 shadow-lg">
              <Image
                src={blog.image}
                alt={blog.title}
                fill
                priority
                unoptimized
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
              />
            </div>

            <div className="mx-auto mt-10 max-w-3xl">
              <div className="space-y-6 text-base leading-8 text-slate-700 sm:text-lg sm:leading-9">
                {blog.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-12 border-t border-slate-200 pt-7">
                <Link
                  href="/#blogs"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                >
                  <ArrowLeft size={17} />
                  Explore more articles
                </Link>
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
