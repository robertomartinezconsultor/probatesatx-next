import Link from "next/link";
import { IconMapPin } from "../ui/Icons";

const areas = [
  {
    title: "San Antonio",
    items: ["Downtown", "Alamo Heights", "Stone Oak", "The Dominion", "Helotes"],
  },
  {
    title: "North Side",
    items: ["Shavano Park", "Hollywood Park", "Castle Hills", "Leon Valley", "Balcones Heights"],
  },
  {
    title: "South & East",
    items: ["Converse", "Live Oak", "Universal City", "Schertz", "Kirby"],
  },
  {
    title: "Surrounding Counties",
    items: ["Bexar", "Comal", "Guadalupe", "Medina", "Kendall"],
  },
];

function citySearchUrl(city: string) {
  return `https://www.google.com/search?q=probate+attorney+${encodeURIComponent(city)}+TX`;
}

export default function AreasServed() {
  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {areas.map((area) => (
          <div key={area.title}>
            <h3 className="flex items-center gap-2 text-lg font-semibold text-[#0a2540] font-[family-name:var(--font-display)] pb-2 mb-4 border-b-2 border-[#c9a84c]">
              <IconMapPin size={18} className="text-[#c9a84c] flex-shrink-0" />
              {area.title}
            </h3>
            <ul className="space-y-2">
              {area.items.map((item) => (
                <li key={item}>
                  <a
                    href={citySearchUrl(item)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm text-gray-600 font-[family-name:var(--font-body)] hover:text-[#c9a84c] hover:pl-1 transition-all duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <p className="text-gray-600 text-[17px] leading-relaxed font-[family-name:var(--font-body)] mb-6">
          Serving all of Bexar County and surrounding areas. Schedule your free consultation today.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-[#c9a84c] hover:bg-[#b8973f] text-white font-semibold text-sm tracking-wide px-8 py-3.5 rounded-lg transition-colors duration-200 font-[family-name:var(--font-body)]"
        >
          Schedule Free Consultation
        </Link>
      </div>
    </div>
  );
}
