import { Suspense } from "react";
import Link from "next/link";
import { Search, ArrowLeft, FileSearch } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BlogCard from "@/components/BlogCard";
import blogs from "@/data/blogs";

export const metadata = {
  title: "Search Blogs | SoumikXpress",
  description: "Search articles on SoumikXpress by title, category or description.",
};

function SearchFallback() {
  return (
    <div className="mt-12 rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
      <Search size={32} className="mx-auto animate-pulse text-blue-500" />
      <p className="mt-4 text-sm text-slate-500">Loading search results...</p>
    </div>
  );
}

async function SearchResults({ searchParams }) {
  const params = await searchParams;
  const query = typeof params?.q === "string" ? params.q.trim() : "";
  const normalizedQuery = query.toLowerCase();

  const results = normalizedQuery
    ? blogs.filter((blog) =>
        [
          blog.title,
          blog.category,
          blog.description,
          ...(Array.isArray(blog.content) ? blog.content : []),
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery)
      )
    : [];

  return (
    <>
      <div className="mt-8">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
            <Search size={21} />
          </span>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-blue-600">
              SoumikXpress Search
            </p>
            <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              {query ? "Search Results" : "Find an Article"}
            </h1>
          </div>
        </div>

        <form action="/search" method="GET" className="mt-7 flex max-w-2xl gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 shadow-sm focus-within:border-blue-400">
            <Search size={19} className="shrink-0 text-slate-400" />
            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder="Search by title, category or keyword..."
              aria-label="Search articles"
              className="w-full min-w-0 bg-transparent py-4 text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            Search
          </button>
        </form>
      </div>

      {query ? (
        <>
          <div className="mb-6 mt-12 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-slate-900">
              {results.length} {results.length === 1 ? "article" : "articles"} found
            </h2>
            <p className="text-sm text-slate-500">
              Results for <span className="font-semibold text-slate-700">“{query}”</span>
            </p>
          </div>

          {results.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {results.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <FileSearch size={38} className="mx-auto text-slate-400" />
              <h2 className="mt-4 text-xl font-extrabold text-slate-900">
                No articles found
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">
                Try another keyword or search using a category such as Technology,
                Programming, Science or Productivity.
              </p>
            </div>
          )}
        </>
      ) : (
        <div className="mt-12 rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
          <FileSearch size={36} className="mx-auto text-slate-400" />
          <p className="mt-4 text-sm text-slate-500">
            Enter a keyword above to search the articles.
          </p>
        </div>
      )}
    </>
  );
}

export default function SearchPage({ searchParams }) {
  return (
    <>
      <Header />
      <main className="min-h-[65vh] bg-slate-50 py-14 sm:py-20">
        <div className="container-custom">
          <Link
            href="/#home"
            className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 transition hover:text-blue-800"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <Suspense fallback={<SearchFallback />}>
            <SearchResults searchParams={searchParams} />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
