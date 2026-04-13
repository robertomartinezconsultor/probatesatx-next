import { Metadata } from 'next';
import Link from 'next/link';
import { getServicesBySilo, getBlogPostsBySilo } from '@/lib/content';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import SchemaMarkup from '@/components/seo/SchemaMarkup';

export const metadata: Metadata = {
  title: 'Texas Estate Planning Guide | San Antonio TX | ProbatesATX',
  description:
    'Comprehensive estate planning services in San Antonio, Texas. Wills, trusts, powers of attorney, deed transfers, and estate plan reviews. Protect your family today.',
  alternates: {
    canonical: 'https://probatesatx.com/estate-planning',
  },
};

export default function EstatePlanningHubPage() {
  const services = getServicesBySilo('estate-planning');
  const blogPosts = getBlogPostsBySilo('estate-planning');

  return (
    <>
      <SchemaMarkup
        type="breadcrumb"
        data={{
          items: [
            { name: 'Home', url: 'https://probatesatx.com' },
            { name: 'Estate Planning', url: 'https://probatesatx.com/estate-planning' },
          ],
        }}
      />

      <main className="max-w-5xl mx-auto px-4 py-12">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Estate Planning' },
          ]}
        />

        {/* Hero */}
        <section className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Texas Estate Planning Guide
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Estate planning is about more than just a will. It is about making sure your family
            is protected — both after you are gone and if you become unable to make decisions for
            yourself. From simple wills to comprehensive trust-based plans, we help San Antonio
            families plan for the future with confidence.
          </p>
        </section>

        {/* Services Grid */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Our Estate Planning Services
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/estate-planning/${service.slug}`}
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

        {/* Why Estate Planning Matters */}
        <section className="mb-16 prose prose-lg prose-blue max-w-none">
          <h2>Why Estate Planning Matters</h2>
          <p>
            Most people think estate planning is only for the wealthy. The truth is, if you own
            a home, have children, or have a bank account, you need an estate plan. Without one,
            the State of Texas makes decisions for your family — who inherits your property, who
            raises your children, and who manages your affairs if you become incapacitated.
          </p>
          <p>
            A comprehensive estate plan includes more than just a will. Powers of attorney ensure
            someone you trust can manage your finances and make medical decisions if you cannot.
            Deed transfers can pass your home to your family without probate. And a living trust
            can keep your entire estate private and out of the courtroom.
          </p>
          <p>
            At ProbatesATX, we offer estate planning services at every level — from a simple will
            starting at $750 to comprehensive trust-based plans. Every package includes transparent,
            flat-fee pricing with no hourly billing surprises.
          </p>
        </section>

        {/* Related Blog Posts */}
        {blogPosts.length > 0 && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Estate Planning Resources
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
            Protect Your Family Today
          </h2>
          <p className="text-lg text-blue-100 mb-6 max-w-xl mx-auto">
            Estate planning does not have to be complicated or expensive. Schedule a free
            consultation and we will help you choose the right plan for your family.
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
