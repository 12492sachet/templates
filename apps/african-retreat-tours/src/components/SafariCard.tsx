import Link from "next/link";
import Image from "next/image";

export type SafariCardProps = {
  title: string;
  destination: string;
  transport?: string;
  image: string;
  href: string;
  days?: string;
  rating?: string;
};

export default function SafariCard({ title, destination, transport, image, href, days, rating = "5/5 Excellent" }: SafariCardProps) {
  return (
    <article className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-[#e3e6ed]">
      <Link href={href} className="block">
        <div className="relative h-48 overflow-hidden rounded-t-xl">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 300px"
          />
          {days && (
            <span className="absolute top-3 left-3 bg-primary text-white text-xs font-semibold px-2.5 py-1 rounded-lg">
              {days}
            </span>
          )}
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
            {days && <span className="text-xs font-semibold text-primary bg-primary-subtle px-2 py-0.5 rounded">Safari</span>}
            <span className="text-[#6e7891] text-xs font-medium">★ {rating}</span>
          </div>
          <h3 className="font-bold text-[#141824] group-hover:text-primary transition-colors line-clamp-2 text-sm">{title}</h3>
          <p className="text-xs text-[#6e7891] mt-1 flex items-center gap-1">📍 {destination}</p>
          {transport && <p className="text-xs text-[#6e7891] mt-0.5">Transport: {transport}</p>}
          <p className="text-[#6e7891] text-xs mt-3">From <span className="font-bold text-[#141824]">Price on Request</span></p>
          <span className="inline-flex items-center justify-center w-full mt-3 py-2.5 rounded-lg bg-primary hover:bg-primary-dark text-white text-sm font-semibold transition-colors">
            Book Now
          </span>
        </div>
      </Link>
    </article>
  );
}
