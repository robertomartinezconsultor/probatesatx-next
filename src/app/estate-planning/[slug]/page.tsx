import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getServiceBySlug, getServicesBySilo, getAllServices } from '@/lib/content';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const services = getServicesBySilo('estate-planning');
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { frontmatter } = await getServiceBySlug(slug);
    return {
      title: `${frontmatter.title} | San Antonio TX | ProbatesATX`,
      description: frontmatter.description,
      alternates: {
        canonical: `https://probatesatx.com/estate-planning/${slug}`,
      },
    };
  } catch {
    return { title: 'Service Not Found' };
  }
}

export default async function EstatePlanningServicePage({ params }: PageProps) {
  const { slug } = await params;

  let service;
  try {
    service = await getServiceBySlug(slug);
  } catch {
    notFound();
  }

  const { frontmatter, content: mdxContent } = service;
  const allServices = getAllServices();
  const relatedServices = allServices.filter((s) =>
    frontmatter.relatedServices?.includes(s.slug)
  );

  return (
    <>
      <SchemaMarkup
        type="legalService"
        data={{
          name: frontmatter.title,
          description: frontmatter.description,
          price: frontmatter.price,
        }}
      />

      {frontmatter.faqItems?.length > 0 && (
        <SchemaMarkup
          type="faq"
          data={{ items: frontmatter.faqItems }}
        />
      )}

      <main className="max-w-4xl mx-auto px-4 py-12">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Estate Planning', href: '/estate-planning' },
            { label: frontmatter.title },
          ]}
        />

        {/* Hero */}
        <section className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {frontmatter.title}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            {frontmatter.description}
          </p>
          {frontmatter.price && (
            <p className="mt-4 text-2xl font-semibold text-blue-700">
              Starting at {frontmatter.price}
            </p>
          )}
        </section>

        {/* MDX Content */}
        <article className="prose prose-lg prose-blue max-w-none mb-16">
          <MDXRemote source={mdxContent} />
        </article>

        {/* FAQ Accordion */}
        {frontmatter.faqItems?.length > 0 && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {frontmatter.faqItems.map((faq, i) => (
                <details
                  key={i}
                  className="group border border-gray-200 rounded-lg"
                >
                  <summary className="flex justify-between items-center cursor-pointer p-5 font-semibold text-gray-900 hover:bg-gray-50">
                    {faq.question}
                    <span className="ml-4 text-gray-400 group-open:rotate-180 transition-transform">
                      &#9660;
                    </span>
                  </summary>
                  <div className="px-5 pb-5 text-gray-600">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Related Services
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedServices.map((s) => (
                <Link
                  key={s.slug}
                  href={`/${s.silo === 'estate-planning' ? 'estate-planning' : 'probate'}/${s.slug}`}
                  className="block p-6 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all"
                >
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {s.description}
                  </p>
                  {s.price && (
                    <p className="mt-3 text-sm font-semibold text-blue-700">
                      From {s.price}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* CTA Banner */}
        <section className="bg-blue-900 text-white rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-blue-100 mb-6 max-w-xl mx-auto">
            Schedule your free consultation today. We will review your situation and recommend the best path forward for your family.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-blue-900 font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors"
          >
            Free Consultation
          </Link>
        </section>
      </main>
    </>
  );
}
