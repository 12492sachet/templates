import Link from "next/link";
import Image from "next/image";

export type ServiceCardProps = {
  title: string;
  description: string;
  image: string;
  href: string;
  cta?: string;
};

export default function ServiceCard({ title, description, image, href, cta = "Learn more" }: ServiceCardProps) {
  return (
    <article className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-[#e3e6ed]">
      <Link href={href} className="block">
        <div className="relative h-48 overflow-hidden rounded-t-xl">
          <Image src={image} alt={title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="400px" />
        </div>
        <div className="p-5">
          <h3 className="font-bold text-lg text-[#141824] group-hover:text-primary transition-colors">{title}</h3>
          <p className="text-[#6e7891] text-sm mt-2 line-clamp-3">{description}</p>
          <span className="inline-block mt-3 text-primary font-semibold text-sm group-hover:underline">{cta} →</span>
        </div>
      </Link>
    </article>
  );
}
