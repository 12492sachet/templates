import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Gallery | African Retreat Tours",
  description: "Photos from our Kenya wildlife safaris and mission trips. Nairobi, Masai Mara, Amboseli, Lake Nakuru and more.",
};

const gallery = [
  { src: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80", alt: "Nairobi National Park", caption: "Nairobi National Park" },
  { src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80", alt: "Masai Mara wildlife", caption: "Masai Mara" },
  { src: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80", alt: "Amboseli elephants", caption: "Amboseli" },
  { src: "https://images.unsplash.com/photo-1535338454770-aa649e1c8f76?w=800&q=80", alt: "Lake Nakuru", caption: "Lake Nakuru" },
  { src: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&q=80", alt: "Mission trip", caption: "Mission trip" },
  { src: "https://images.unsplash.com/photo-1559827260-dc66d43bef33?w=800&q=80", alt: "Kenya beach", caption: "Diani Beach" },
  { src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80", alt: "Safari sunset", caption: "Safari sunset" },
  { src: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80", alt: "Wildlife", caption: "Wildlife" },
  { src: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80", alt: "Safari vehicle", caption: "Safari" },
];

export default function GalleryPage() {
  return (
    <div>
      <section className="bg-[#141824] py-16 text-center text-white">
        <h1 className="text-4xl font-bold">Gallery</h1>
        <p className="text-white/90 mt-2 max-w-xl mx-auto px-4">Photos from our Kenya safaris and mission trips</p>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.map((img, i) => (
            <figure key={i} className="group rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-amber-100">
              <div className="relative aspect-[4/3]">
                <Image src={img.src} alt={img.alt} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 400px" />
              </div>
              <figcaption className="p-3 bg-white text-stone-700 font-medium text-sm">{img.caption}</figcaption>
            </figure>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link href="/enquire" className="inline-block bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-lg transition-colors">
            Plan your safari
          </Link>
        </div>
      </section>
    </div>
  );
}
