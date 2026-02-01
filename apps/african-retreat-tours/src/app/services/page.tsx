import Link from "next/link";
import Image from "next/image";
import ServiceCard from "@/components/ServiceCard";

export const metadata = {
  title: "Our Services | African Retreat Tours",
  description: "Wildlife safaris, mission trips, vehicle hire, air ticketing, hotel reservations, meetings & conferencing in Kenya.",
};

const services = [
  {
    title: "Wildlife Safaris in Kenya & East Africa",
    description: "Expertly guided tours through world-renowned national parks, game reserves, and conservancies. Big Five encounters, luxury to adventure—tailored to your travel dreams.",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80",
    href: "/kenya-safaris",
    cta: "View safaris",
  },
  {
    title: "Short-Term Mission Travel Trips",
    description: "Youth Ministry Missions, Sports and Culture, Women Empowerment, Slum Evangelism, Church Planting & Evangelism, Leadership/Pastor Training. Seamless logistics and ground handling.",
    image: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=600&q=80",
    href: "/mission-trips",
    cta: "Learn more",
  },
  {
    title: "Safari Transportation & Vehicle Hire",
    description: "Premium car hire across Kenya. 4×4 Toyota Land Cruiser, Safari Minivan, Prado, RAV4, 7-seater mini-van, luxury 25–33 seater bus. Driver-guides included.",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&q=80",
    href: "/contact",
    cta: "Read more",
  },
  {
    title: "Air Ticketing & Flight Bookings",
    description: "Flight ticketing for numerous airlines serving Kenya. Unbeatable prices and airport transfers to all major airports across Kenya.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80",
    href: "/contact",
    cta: "Read more",
  },
  {
    title: "Hotel Reservations",
    description: "Carefully selected accommodations for safaris and mission trips. From luxury lodges to mission-focused stays.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
    href: "/contact",
    cta: "Read more",
  },
  {
    title: "Meeting and Conferencing in Kenya",
    description: "Venues and logistics for corporate events, conferences, and group meetings across Kenya.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    href: "/contact",
    cta: "Read more",
  },
];

export default function ServicesPage() {
  return (
    <div>
      <section className="relative h-64 bg-[#141824] flex items-center justify-center">
        <Image src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&q=80" alt="Safari" fill className="object-cover opacity-60" />
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl font-bold">Our Services</h1>
          <p className="text-white/90 mt-2">Everything you need for your Kenya safari or mission trip</p>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link href="/enquire" className="inline-block bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-lg transition-colors">
            Request a quote
          </Link>
        </div>
      </section>
    </div>
  );
}
