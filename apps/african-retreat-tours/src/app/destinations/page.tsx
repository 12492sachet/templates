import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Kenya Safari Destinations | African Retreat Tours",
  description: "Explore Kenya wildlife parks, reserves, conservancies, mountains & beaches. Nairobi NP, Masai Mara, Amboseli, Lake Nakuru, Tsavo, Diani & more.",
};

const parks = [
  { id: "nairobi", name: "Nairobi National Park", desc: "Wildlife on the city doorstep", image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&q=80" },
  { id: "nakuru", name: "Lake Nakuru National Park", desc: "Bird watching & rhinos", image: "https://images.unsplash.com/photo-1535338454770-aa649e1c8f76?w=600&q=80" },
  { id: "masai-mara", name: "Masai Mara National Reserve", desc: "Wildlife & migration safaris", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80" },
  { id: "amboseli", name: "Amboseli National Park", desc: "Elephants with Kilimanjaro views", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=600&q=80" },
  { id: "naivasha", name: "Lake Naivasha", desc: "Safaris & activities", image: "https://images.unsplash.com/photo-1535338454770-aa649e1c8f76?w=600&q=80" },
  { id: "ol-pejeta", name: "Ol Pejeta Conservancy", desc: "Big Five & conservation", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=600&q=80" },
  { id: "tsavo", name: "Tsavo East & West National Parks", desc: "Red elephants & vast wilderness", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=600&q=80" },
  { id: "aberdare", name: "Aberdare National Park", desc: "Forest & The Ark Lodge", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80" },
  { id: "samburu", name: "Samburu National Reserve", desc: "Special Five & northern Kenya", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=600&q=80" },
  { id: "meru", name: "Meru National Park", desc: "Off-the-beaten-track safari", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80" },
  { id: "taita", name: "Taita Hills Wildlife Sanctuary", desc: "Salt Lick & Tsavo gateway", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=600&q=80" },
];

const beaches = [
  { id: "diani", name: "Diani Beach", image: "https://images.unsplash.com/photo-1559827260-dc66d43bef33?w=600&q=80" },
  { id: "mombasa", name: "Mombasa", image: "https://images.unsplash.com/photo-1559827260-dc66d43bef33?w=600&q=80" },
  { id: "malindi", name: "Malindi & Watamu", image: "https://images.unsplash.com/photo-1559827260-dc66d43bef33?w=600&q=80" },
  { id: "lamu", name: "Lamu Island", image: "https://images.unsplash.com/photo-1559827260-dc66d43bef33?w=600&q=80" },
];

export default function DestinationsPage() {
  return (
    <div>
      <section className="relative h-64 bg-[#141824] flex items-center justify-center">
        <Image src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&q=80" alt="Kenya safari" fill className="object-cover opacity-60" />
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl font-bold">Kenya Safari Destinations</h1>
          <p className="text-white/90 mt-2">Wildlife parks, reserves, conservancies, mountains & beaches</p>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <p className="text-stone-600 text-center max-w-3xl mx-auto mb-12">
          Kenya, often hailed as the &quot;cradle of safari,&quot; offers dramatic landscapes, vibrant cultures, and unparalleled wildlife. From vast savannas teeming with the Big Five to shimmering lakes and lush forests.
        </p>

        <h2 className="text-2xl font-bold text-stone-800 mb-6">Wildlife Parks & Reserves</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {parks.map((p) => (
            <Link key={p.id} href={`#${p.id}`} className="group block bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl border border-[#e3e6ed] transition-all">
              <div className="relative h-48">
                <Image src={p.image} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform" sizes="400px" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-stone-800 group-hover:text-primary">{p.name}</h3>
                <p className="text-sm text-stone-500">{p.desc}</p>
              </div>
            </Link>
          ))}
        </div>

        <h2 className="text-2xl font-bold text-stone-800 mt-16 mb-6">Beach Destinations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {beaches.map((b) => (
            <Link key={b.id} href={`#${b.id}`} className="group block bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl border border-[#e3e6ed] transition-all">
              <div className="relative h-40">
                <Image src={b.image} alt={b.name} fill className="object-cover group-hover:scale-105 transition-transform" sizes="300px" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-stone-800 group-hover:text-primary">{b.name}</h3>
              </div>
            </Link>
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
