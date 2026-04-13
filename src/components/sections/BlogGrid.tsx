import Button from "../ui/Button";
import { IconArrowRight, IconDocument, IconScale, IconShield } from "../ui/Icons";

const posts = [
  {
    tag: "Guide",
    title: "How Long Does Probate Take in Texas?",
    description:
      "A complete timeline breakdown of the Texas probate process — from filing to final distribution. Learn what affects the duration.",
    href: "/blog/how-long-probate-texas",
  },
  {
    tag: "Costs",
    title: "Probate Cost in San Antonio: 2026 Guide",
    description:
      "What to expect for court fees, attorney costs, and hidden expenses. See why flat-fee pricing saves families thousands.",
    href: "/blog/probate-cost-san-antonio",
  },
  {
    tag: "Planning",
    title: "5 Ways to Avoid Probate in Texas",
    description:
      "From TOD deeds to living trusts — practical strategies to keep your estate out of probate court and save your family time.",
    href: "/blog/avoid-probate-texas",
  },
];

const tagColors: Record<string, string> = {
  Guide: "bg-[#c9a84c]/10 text-[#c9a84c]",
  Costs: "bg-[#0a2540]/10 text-[#0a2540]",
  Planning: "bg-emerald-50 text-emerald-700",
};

const tagIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Guide: IconDocument,
  Costs: IconScale,
  Planning: IconShield,
};

export default function BlogGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {posts.map((post) => (
        <a
          key={post.href}
          href={post.href}
          className="group flex flex-col bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300"
        >
          {/* Gold top line on hover */}
          <div className="h-1 bg-transparent group-hover:bg-[#c9a84c] transition-colors duration-300" />
          <div className="p-6 flex flex-col flex-1">
            <span
              className={`inline-flex items-center gap-1.5 self-start text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full mb-4 ${
                tagColors[post.tag] || "bg-gray-100 text-gray-600"
              }`}
            >
              {tagIcons[post.tag] && (() => { const TagIcon = tagIcons[post.tag]; return <TagIcon size={12} />; })()}
              {post.tag}
            </span>
            <h3 className="text-lg font-semibold text-[#0a2540] font-[family-name:var(--font-display)] mb-2 group-hover:text-[#c9a84c] transition-colors">
              {post.title}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed font-[family-name:var(--font-body)] flex-1">
              {post.description}
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0a2540] group-hover:text-[#c9a84c] transition-colors">
              Read Article
              <IconArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </a>
      ))}

      {/* CTA spans full width below */}
      <div className="md:col-span-3 text-center mt-6">
        <Button variant="outline" size="md" href="/blog">
          View All Articles
        </Button>
      </div>
    </div>
  );
}
