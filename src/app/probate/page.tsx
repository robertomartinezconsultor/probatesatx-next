import { Metadata } from 'next';
import Link from 'next/link';
import { getServicesBySilo, getBlogPostsBySilo } from '@/lib/content';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import SchemaMarkup from '@/components/seo/SchemaMarkup';

export const metadata: Metadata = {
  title: 'Complete Texas Probate Guide | San Antonio TX | ProbatesATX',
  description:
    'Everything you need to know about probate in Texas. Muniment of Title, Independent Administration, Small Estate Affidavits, Heirship proceedings, and more. Serving San Antonio and Bexar County.',
  alternates: {
    canonical: 'https://probatesatx.com/probate',
  },
};

export default function ProbateHubPage() {
  const services = getServicesBySilo('probate');
  const blogPosts = getBlogPostsBySilo('probate');

  return (
    <>
      <SchemaMarkup
        type="breadcrumb"
        data={{
          items: [
            { name: 'Home', url: 'https://probatesatx.com' },
            { name: 'Probate Services', url: 'https://probatesatx.com/probate' },
          ],
        }}
      />

      <main className="max-w-5xl mx-auto px-4 py-12">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Probate Services' },
          ]}
        />

        {/* Hero */}
        <section className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Complete Texas Probate Guide
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Probate is the legal process of settling a deceased person&apos;s estate in Texas.
            Whether your loved one left a will or not, we guide families through every step —
            from the simplest Muniment of Title to complex heirship proceedings. Serving San
            Antonio, Bexar County, and all of Texas.
          </p>
        </section>

        {/* Services Grid */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Our Probate Services
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/probate/${service.slug}`}
                className="block p-6 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-3 line-clamp-3">
                  {service.description}
                </p>
                {service.price && (
                  <p className="text-sm font-semibold text-blue-700">
                    Starting at {service.price}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </section>

        {/* Understanding Probate */}
        <section className="mb-16 prose prose-lg prose-blue max-w-none">
          <h2>Understanding Probate in Texas</h2>
          <p>
            When someone passes away in Texas, their assets must be legally transferred to
            their heirs or beneficiaries. The method used depends on several factors: whether
            there was a will, the size and complexity of the estate, whether there are unpaid
            debts, and the family situation.
          </p>
          <p>
            Texas offers several probate options, ranging from the simple Muniment of Title
            (for estates with a will and no debts) to full Independent Administration (for
            estates that need active management). For smaller estates, a Small Estate Affidavit
            may allow you to skip the courtroom entirely. And when there is no will, a
            Determination of Heirship establishes who inherits under Texas law.
          </p>
          <p>
            At ProbatesATX, we help you determine which option is right for your family and
            handle the entire process from start to finish. Every situation is different, and
            we believe every family deserves clear guidance and transparent pricing.
          </p>
        </section>

        {/* Related Blog Posts */}
        {blogPosts.length > 0 && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Probate Resources
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {blogPosts.slice(0, 4).map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="block p-6 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all"
                >
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {post.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="bg-blue-900 text-white rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Not Sure Which Probate Option You Need?
          </h2>
          <p className="text-lg text-blue-100 mb-6 max-w-xl mx-auto">
            Every family&apos;s situation is different. Schedule a free consultation and we will
            review your case and recommend the best path forward.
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
