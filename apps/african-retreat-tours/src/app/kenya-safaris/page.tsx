import Link from "next/link";
import Image from "next/image";
import SafariCard from "@/components/SafariCard";

export const metadata = {
  title: "Kenya Wildlife Safaris | African Retreat Tours",
  description: "4×4 wildlife safaris from Nairobi and Kenya coast. Masai Mara, Amboseli, Lake Nakuru, Ol Pejeta, Samburu, Tsavo. Price on request.",
};

const safarisFromNairobi = [
  { title: "Nairobi Park Half Day Excursion", destination: "Nairobi National Park", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80", href: "/enquire", days: "Half day" },
  { title: "2 Days Amboseli Kenya Wildlife Safari", destination: "Amboseli National Park", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80", href: "/enquire", days: "2 Days" },
  { title: "3 Days Amboseli Kenya Wildlife Safari", destination: "Amboseli National Park", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80", href: "/enquire", days: "3 Days" },
  { title: "3 Days Masai Mara Kenya Wildlife & Migration Safari", destination: "Masai Mara National Reserve", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80", href: "/enquire", days: "3 Days" },
  { title: "3 Days Ol Pejeta Conservancy Conservation Safari", destination: "Ol Pejeta Conservancy", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80", href: "/enquire", days: "3 Days" },
  { title: "3 Days Samburu Kenya Special 5 Safari", destination: "Samburu National Reserve", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80", href: "/enquire", days: "3 Days" },
  { title: "4 Days Lake Nakuru & Masai Mara Kenya Wildlife Safari", destination: "Lake Nakuru & Masai Mara", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1535338454770-aa649e1c8f76?w=800&q=80", href: "/enquire", days: "4 Days" },
  { title: "4 Day Masai Mara Road Safari from Nairobi", destination: "Masai Mara Reserve", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80", href: "/enquire", days: "4 Days" },
  { title: "5 Days Best of Kenya Safari: Ol Pejeta, Lake Nakuru, Masai Mara", destination: "Ol Pejeta, Lake Nakuru & Masai Mara", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80", href: "/enquire", days: "5 Days" },
  { title: "6 Days Kenya Safari: Amboseli, Lake Naivasha & Masai Mara", destination: "Amboseli, Lake Naivasha & Masai Mara", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80", href: "/enquire", days: "6 Days" },
  { title: "7 Days Best of Kenya Family Safari: Samburu, Ol Pejeta, Nakuru & Mara", destination: "Samburu, Ol Pejeta, Nakuru & Mara", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80", href: "/enquire", days: "7 Days" },
];

const experiences = [
  { title: "Hot Air Balloon Safari Ride", destination: "Masai Mara, Amboseli & Serengeti (extra activity)", transport: "Hot air balloon", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80", href: "/enquire" },
  { title: "Masai Village Visit", destination: "Amboseli, Masai Mara & Serengeti (extra activity)", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80", href: "/enquire" },
];

const safarisFromBeach = [
  { title: "1 Day Tsavo East National Park Road Safari from Diani", destination: "Tsavo East (Red elephants)", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80", href: "/enquire", days: "1 Day" },
  { title: "2 Days Tsavo East & Taita Hills Sanctuary from Diani", destination: "Tsavo East & Taita Hills", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80", href: "/enquire", days: "2 Days" },
  { title: "3 Days Tsavo East and Taita Hills Salt Lick from Diani/Mombasa", destination: "Tsavo East & Taita Hills", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80", href: "/enquire", days: "3 Days" },
  { title: "4 Days Tsavo East, Amboseli & Tsavo West from Diani/Mombasa", destination: "Tsavo East, Amboseli & Tsavo West", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80", href: "/enquire", days: "4 Days" },
  { title: "5 Days Tsavo West, Amboseli & Tsavo East from Diani/Mombasa", destination: "Tsavo West, Amboseli & Tsavo East", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80", href: "/enquire", days: "5 Days" },
];

export default function KenyaSafarisPage() {
  return (
    <div>
      <section className="relative h-64 bg-[#141824] flex items-center justify-center">
        <Image src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&q=80" alt="Kenya safari" fill className="object-cover opacity-60" />
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl font-bold">Kenya Wildlife Safaris</h1>
          <p className="text-amber-100 mt-2">4×4 wildlife safaris, day trips & excursions from Nairobi and Kenya coast</p>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <p className="text-stone-600 text-center max-w-3xl mx-auto mb-12">
          Your safari can begin the moment you arrive in Nairobi—at JKIA, your hotel, or residence. We also offer safaris from Mombasa and Diani Beach.
        </p>

        <h2 id="nairobi" className="text-2xl font-bold text-stone-800 mb-6">Safaris from Nairobi</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {safarisFromNairobi.map((s) => (
            <SafariCard key={s.title} {...s} />
          ))}
        </div>

        <h2 className="text-2xl font-bold text-stone-800 mb-6">Experiences (Extra Activities)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
          {experiences.map((s) => (
            <SafariCard key={s.title} {...s} days={undefined} />
          ))}
        </div>

        <h2 className="text-2xl font-bold text-stone-800 mb-6">Safaris from Mombasa & Diani Beach</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {safarisFromBeach.map((s) => (
            <SafariCard key={s.title} {...s} />
          ))}
        </div>

        <div className="text-center">
          <Link href="/enquire" className="inline-block bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-lg transition-colors">
            Request a quote
          </Link>
        </div>
      </section>
    </div>
  );
}
