import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/content";
import SchemaMarkup from "@/components/seo/SchemaMarkup";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const { slug } = await params;
    const { frontmatter } = getBlogPostBySlug(slug);
    return {
      title: frontmatter.title,
      description: frontmatter.description,
      authors: [{ name: frontmatter.author }],
      openGraph: {
        title: frontmatter.title,
        description: frontmatter.description,
        type: "article",
        publishedTime: frontmatter.date,
        authors: [frontmatter.author],
        url: `https://probatesatx.com/blog/${frontmatter.slug}/`,
      },
      alternates: {
        canonical: frontmatter.canonicalUrl || `https://probatesatx.com/blog/${frontmatter.slug}/`,
      },
    };
  } catch {
    return {};
  }
}

const SILO_LABELS: Record<string, string> = {
  probate: "Probate",
  "estate-planning": "Estate Planning",
  "inherited-property": "Inherited Property",
};

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  let post;
  try {
    post = getBlogPostBySlug(slug);
  } catch {
    notFound();
  }

  const { frontmatter, content } = post;

  const breadcrumbItems = [
    { name: "Home", url: "https://probatesatx.com/" },
    { name: "Blog", url: "https://probatesatx.com/blog/" },
    { name: frontmatter.title, url: `https://probatesatx.com/blog/${frontmatter.slug}/` },
  ];

  return (
    <>
      {/* Schema Markup */}
      <SchemaMarkup
        type="breadcrumb"
        data={{ items: breadcrumbItems }}
      />
      <SchemaMarkup
        type="article"
        data={{
          headline: frontmatter.title,
          author: frontmatter.author,
          datePublished: frontmatter.date,
          dateModified: frontmatter.date,
          url: `https://probatesatx.com/blog/${frontmatter.slug}/`,
          publisherName: "ProbatesATX",
        }}
      />

      <article className="py-12 md:py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-gray-500">
            <ol className="flex flex-wrap items-center gap-1">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/blog/" className="hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>/</li>
              <li className="text-gray-900 font-medium truncate max-w-[200px] md:max-w-none">
                {frontmatter.title}
              </li>
            </ol>
          </nav>

          {/* Article Header */}
          <header className="mb-10">
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary mb-4">
              {SILO_LABELS[frontmatter.silo] ?? frontmatter.silo}
            </span>
            <h1 className="font-cormorant text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
              {frontmatter.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>By {frontmatter.author}</span>
              <span>&bull;</span>
              <time dateTime={frontmatter.date}>
                {new Date(frontmatter.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </div>
          </header>

          {/* MDX Content */}
          <div className="prose prose-lg prose-gray max-w-none prose-headings:font-cormorant prose-headings:text-gray-900 prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900">
            <MDXRemote source={content} />
          </div>

          {/* Related Services */}
          {frontmatter.relatedServices && frontmatter.relatedServices.length > 0 && (
            <aside className="mt-12 rounded-2xl border border-gray-200 bg-gray-50 p-6">
              <h2 className="font-cormorant text-xl font-bold text-gray-900 mb-3">
                Related Services
              </h2>
              <ul className="space-y-2">
                {frontmatter.relatedServices.map((slug) => (
                  <li key={slug}>
                    <Link
                      href={`/probate/${slug}/`}
                      className="text-primary hover:underline font-medium"
                    >
                      {slug
                        .split("-")
                        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                        .join(" ")}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {/* CTA Banner */}
          <div className="mt-12 rounded-2xl bg-gradient-to-r from-primary to-primary/80 p-8 text-center text-white">
            <h2 className="font-cormorant text-2xl md:text-3xl font-bold mb-3">
              Need Help with Probate?
            </h2>
            <p className="mb-6 text-white/90 max-w-lg mx-auto">
              Schedule a free consultation with a San Antonio probate attorney.
              We will review your case and give you a clear, honest plan.
            </p>
            <Link
              href="/contact/"
              className="inline-block rounded-lg bg-white px-8 py-3 font-semibold text-primary shadow hover:bg-gray-50 transition"
            >
              Free Consultation
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
