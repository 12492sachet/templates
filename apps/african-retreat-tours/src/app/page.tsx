import Link from "next/link";
import Image from "next/image";
import Hero from "@/components/Hero";
import SafariCard from "@/components/SafariCard";

const featuredSafaris = [
  {
    title: "Nairobi Park Half Day Excursion",
    destination: "Nairobi National Park",
    transport: "4×4 safari Land Cruiser jeep",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80",
    href: "/kenya-safaris#nairobi",
    days: "Half day",
  },
  {
    title: "3 Days Masai Mara Kenya Wildlife & Migration Safari",
    destination: "Masai Mara National Reserve",
    transport: "4×4 safari Land Cruiser jeep",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80",
    href: "/kenya-safaris#masai-mara",
    days: "3 Days",
  },
  {
    title: "3 Days Amboseli Kenya Wildlife Safari",
    destination: "Amboseli National Park",
    transport: "4×4 safari Land Cruiser jeep",
    image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80",
    href: "/kenya-safaris#amboseli",
    days: "3 Days",
  },
  {
    title: "4 Days Lake Nakuru & Masai Mara Kenya Wildlife Safari",
    destination: "Lake Nakuru & Masai Mara",
    transport: "4×4 safari Land Cruiser jeep",
    image: "https://images.unsplash.com/photo-1535338454770-aa649e1c8f76?w=800&q=80",
    href: "/kenya-safaris#nakuru-mara",
    days: "4 Days",
  },
];

const tourDestinations = [
  { name: "Nairobi National Park", sub: "Safari excursions", image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&q=80", href: "/destinations#nairobi" },
  { name: "Masai Mara", sub: "Migration safaris", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80", href: "/destinations#masai-mara" },
  { name: "Amboseli", sub: "Elephants & Kilimanjaro", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=600&q=80", href: "/destinations#amboseli" },
  { name: "Lake Nakuru", sub: "Bird watching", image: "https://images.unsplash.com/photo-1535338454770-aa649e1c8f76?w=600&q=80", href: "/destinations#nakuru" },
  { name: "Diani Beach", sub: "Beach & safaris", image: "https://images.unsplash.com/photo-1559827260-dc66d43bef33?w=600&q=80", href: "/destinations#beach" },
];

const destinationsCarousel = [
  { name: "Nairobi National Park", tours: "Safari packages", image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&q=80", href: "/destinations#nairobi" },
  { name: "Masai Mara", tours: "Migration & wildlife", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80", href: "/destinations#masai-mara" },
  { name: "Amboseli", tours: "Big Five safaris", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=600&q=80", href: "/destinations#amboseli" },
  { name: "Lake Nakuru", tours: "Bird & rhino", image: "https://images.unsplash.com/photo-1535338454770-aa649e1c8f76?w=600&q=80", href: "/destinations#nakuru" },
  { name: "Tsavo East & West", tours: "Red elephants", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=600&q=80", href: "/destinations#tsavo" },
];

const touristPhotos = [
  { caption: "Nairobi National Park", image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&q=80", href: "/gallery" },
  { caption: "Masai Mara", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80", href: "/gallery" },
  { caption: "Amboseli", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=600&q=80", href: "/gallery" },
  { caption: "Lake Nakuru", image: "https://images.unsplash.com/photo-1535338454770-aa649e1c8f76?w=600&q=80", href: "/gallery" },
  { caption: "Diani Beach", image: "https://images.unsplash.com/photo-1559827260-dc66d43bef33?w=600&q=80", href: "/gallery" },
  { caption: "Safari sunset", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80", href: "/gallery" },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Section 1: Tour & Travel - Phoenix style two-column grid */}
      <section className="pt-8 pb-16 md:pt-12 md:pb-20">
        <div className="container-medium relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-[#6e7891] mb-2 text-sm uppercase tracking-wide">Season of</h4>
                <h2 className="text-2xl md:text-3xl font-semibold text-[#141824] mb-4">
                  Tour & <span className="text-primary font-bold">Travel</span>
                </h2>
                <p className="text-[#6e7891] text-sm md:text-base mb-6">
                  This is the perfect season for safaris and mission trips. At African Retreat Tours, you can easily select the best travel option for your next Kenya safari—wildlife safaris, mission trips, beach retreats, and more.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {tourDestinations.slice(0, 4).map((d) => (
                  <Link key={d.name} href={d.href} className="img-zoom-hover group relative aspect-[4/3] rounded-xl overflow-hidden">
                    <Image src={d.image} alt={d.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="280px" />
                    <div className="backdrop-faded rounded-xl">
                      <span className="font-bold text-white text-sm">{d.name}</span>
                      <p className="text-white/80 text-xs mt-0.5">{d.sub}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <Link href="/destinations" className="img-zoom-hover group relative aspect-[4/3] lg:aspect-auto lg:min-h-[320px] rounded-xl overflow-hidden flex-1">
                <Image src="https://images.unsplash.com/photo-1559827260-dc66d43bef33?w=800&q=80" alt="Kenya beach & safari" fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 1024px) 100vw, 50vw" />
                <div className="backdrop-faded rounded-xl">
                  <span className="font-bold text-white text-lg">Kenya Safaris & Beach</span>
                  <p className="text-white/80 text-sm mt-1">Destinations & packages</p>
                </div>
              </Link>
              <Link href="/destinations" className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold text-sm transition-colors">
                Explore more <span className="text-lg">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Travel more, spend less - Phoenix style centered heading + horizontal cards */}
      <section className="pb-16 pt-0">
        <div className="container-medium text-center mb-10">
          <h3 className="text-2xl font-semibold text-[#141824] mb-2">Travel more, spend less</h3>
          <p className="text-[#6e7891] text-sm max-w-xl mx-auto">Working with African Retreat Tours means you&apos;ll have tailored plans and transparent pricing for your safari or mission trip.</p>
        </div>
        <div className="container-medium overflow-hidden">
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {destinationsCarousel.map((d) => (
              <Link key={d.name} href={d.href} className="img-zoom-hover group relative flex-shrink-0 w-[280px] sm:w-full aspect-[3/4] rounded-xl overflow-hidden">
                <Image src={d.image} alt={d.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="280px" />
                <div className="backdrop-faded rounded-xl">
                  <span className="font-bold text-white">{d.name}</span>
                  <p className="text-white/80 text-xs mt-1">{d.tours}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: The best of our safaris - Phoenix hotel cards style */}
      <section className="py-8 md:py-12">
        <div className="container-medium">
          <h3 className="text-2xl font-semibold text-[#141824] mb-2 text-center lg:text-left">The best of our safaris</h3>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8 text-center lg:text-left">
            <p className="text-[#6e7891] text-sm mb-0">Hand-picked Kenya safari packages. Price on request for tailored quotes.</p>
            <Link href="/kenya-safaris" className="text-primary font-semibold text-sm hover:underline shrink-0">View all →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredSafaris.map((s) => (
              <SafariCard key={s.title} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Popular Attractions → Top Kenya Safari Destinations */}
      <section className="py-12 overflow-hidden">
        <div className="container-medium relative">
          <h3 className="text-2xl font-semibold text-[#141824] text-center mb-2">Top Kenya Safari Destinations</h3>
          <p className="text-[#6e7891] text-center text-sm mb-8">Wildlife parks, reserves, conservancies & beaches.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tourDestinations.map((d) => (
              <Link key={d.name} href={d.href} className="img-zoom-hover group relative aspect-[4/3] min-h-[220px] rounded-xl overflow-hidden">
                <Image src={d.image} alt={d.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                <div className="backdrop-faded rounded-xl">
                  <span className="font-bold text-white text-lg">{d.name}</span>
                  <p className="text-white/80 text-sm">{d.sub}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="flex items-center justify-center gap-3 mt-8">
            <span className="text-[#6e7891] font-medium text-sm">Explore more destinations</span>
            <Link href="/destinations" className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors">
              <span className="text-sm">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 5: Get Updates & More - Phoenix newsletter */}
      <section className="py-12 md:py-16">
        <div className="container-medium">
          <div className="max-w-3xl mx-auto flex flex-col md:flex-row md:items-center gap-8 text-center md:text-left">
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-[#141824] mb-2">Get Updates & More</h3>
              <p className="text-[#6e7891] text-sm mb-6">Subscribe to our newsletter for safari offers and travel tips.</p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto md:mx-0" action="#" method="post">
                <input type="email" placeholder="Email" name="email" className="flex-1 rounded-lg border border-[#e3e6ed] px-4 py-3 text-sm text-[#141824] outline-none focus:ring-2 focus:ring-primary focus:border-primary" />
                <button type="submit" className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-5 py-3 rounded-lg text-sm transition-colors">
                  Subscribe <span className="text-xs">→</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Latest photos from tourists - Phoenix style */}
      <section className="pb-16 pt-0">
        <div className="container-medium">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-[#141824] mb-2">Latest photos from travellers</h3>
            <p className="text-[#6e7891] text-sm mb-0">See how our guests enjoyed their safari with African Retreat Tours.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {touristPhotos.map((p) => (
              <Link key={p.caption} href={p.href} className="img-zoom-hover group relative aspect-[4/3] rounded-xl overflow-hidden">
                <Image src={p.image} alt={p.caption} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                <div className="backdrop-faded rounded-xl">
                  <span className="font-semibold text-white/90 text-sm flex items-center gap-2">📍 {p.caption}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
