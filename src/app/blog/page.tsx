import type { Metadata } from "next";
import Link from "next/link";
import { getAllBlogPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Probate Blog | Texas Probate Guides & Articles",
  description:
    "Expert guides on Texas probate, estate planning, and inherited property. Free articles from a San Antonio probate attorney covering timelines, costs, executor duties, and more.",
  alternates: {
    canonical: "https://probatesatx.com/blog/",
  },
};

const SILO_LABELS: Record<string, string> = {
  probate: "Probate",
  "estate-planning": "Estate Planning",
  "inherited-property": "Inherited Property",
};

const SILO_COLORS: Record<string, string> = {
  probate: "bg-primary/10 text-primary",
  "estate-planning": "bg-accent/10 text-accent",
  "inherited-property": "bg-emerald-100 text-emerald-700",
};

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/5 via-white to-accent/5 py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-cormorant text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Probate Blog
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Expert guides on Texas probate law, estate planning, and inherited
            property. Written by a San Antonio probate attorney for real
            families.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md hover:border-primary/30"
              >
                {/* Tag */}
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                    SILO_COLORS[post.silo] ?? "bg-gray-100 text-gray-600"
                  }`}
                >
                  {SILO_LABELS[post.silo] ?? post.silo}
                </span>

                {/* Title */}
                <h2 className="mt-4 font-cormorant text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                  <Link href={`/blog/${post.slug}/`}>{post.title}</Link>
                </h2>

                {/* Date */}
                <time
                  dateTime={post.date}
                  className="mt-2 block text-sm text-gray-500"
                >
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>

                {/* Description */}
                <p className="mt-3 text-sm text-gray-600 line-clamp-3">
                  {post.description}
                </p>

                {/* Read More */}
                <Link
                  href={`/blog/${post.slug}/`}
                  className="mt-4 inline-flex items-center text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
                >
                  Read Article &rarr;
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary/5 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-cormorant text-3xl font-bold text-gray-900 mb-4">
            Have a Probate Question?
          </h2>
          <p className="text-gray-600 mb-6 max-w-xl mx-auto">
            Schedule a free consultation with a San Antonio probate attorney. We
            will review your situation and give you clear, honest answers.
          </p>
          <Link
            href="/contact/"
            className="inline-block rounded-lg bg-primary px-8 py-3 text-white font-semibold shadow hover:bg-primary/90 transition"
          >
            Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
