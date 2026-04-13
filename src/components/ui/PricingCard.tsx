interface PricingCardProps {
  title: string;
  price: string;
  description: string;
  features: string[];
  href: string;
  popular?: boolean;
}

export default function PricingCard({
  title,
  price,
  description,
  features,
  href,
  popular = false,
}: PricingCardProps) {
  return (
    <div
      className={`relative flex flex-col rounded-xl border-2 bg-white p-8 transition-shadow duration-300 hover:shadow-lg ${
        popular ? "border-[#c9a84c]" : "border-gray-200"
      }`}
    >
      {popular && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#c9a84c] px-4 py-1 text-xs font-semibold uppercase tracking-wider text-white">
          Most Popular
        </span>
      )}
      <h3 className="text-xl font-semibold text-[#0a2540]">{title}</h3>
      <p className="mt-4 text-4xl font-bold text-[#c9a84c]">{price}</p>
      <p className="mt-2 text-gray-600">{description}</p>
      <ul className="mt-6 flex-1 space-y-3">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2 text-gray-700">
            <svg
              className="mt-0.5 h-5 w-5 shrink-0 text-[#c9a84c]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <a
        href={href}
        className="mt-8 block rounded-sm bg-[#c9a84c] px-6 py-3 text-center text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#b8963f]"
      >
        Get Started
      </a>
    </div>
  );
}
