import SchemaMarkup from '@/components/seo/SchemaMarkup';
import { IconChevronRight } from '../ui/Icons';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  const schemaItems = items.map((item) => ({
    name: item.label,
    url: item.href
      ? `https://probatesatx.com${item.href}`
      : '',
  }));

  return (
    <>
      <SchemaMarkup
        type="breadcrumb"
        data={{ items: schemaItems }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-6">
        <ol className="flex flex-wrap items-center gap-1">
          {items.map((item, i) => (
            <li key={i} className="flex items-center gap-1">
              {i > 0 && (
                <IconChevronRight size={14} className="text-gray-400" />
              )}
              {item.href && i < items.length - 1 ? (
                <a
                  href={item.href}
                  className="text-blue-700 hover:text-blue-900 hover:underline"
                >
                  {item.label}
                </a>
              ) : (
                <span className="text-gray-700 font-medium" aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
