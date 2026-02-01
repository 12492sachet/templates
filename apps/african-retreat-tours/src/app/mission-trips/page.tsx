import Link from "next/link";
import Image from "next/image";
import SafariCard from "@/components/SafariCard";

export const metadata = {
  title: "Mission Trips & Volunteering in Kenya | African Retreat Tours",
  description: "Life-changing short-term mission travel trips in Kenya. Youth Ministry, Medical Mission, Church Planting, Women Empowerment, Slum Evangelism.",
};

const missionTrips = [
  { title: "11 Days Medical Mission Trip to Kenya", destination: "Lake Nakuru & Masai Mara", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&q=80", href: "/enquire", days: "11 Days" },
  { title: "14 Days Adventure Kenya Mission Trip", destination: "Several", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&q=80", href: "/enquire", days: "14 Days" },
  { title: "14 Days Youth Mission Trip To Kenya", destination: "Various options available", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&q=80", href: "/enquire", days: "14 Days" },
  { title: "15 Days Kenya Mission Trip: Amboseli, Samburu, Sweetwaters, Lake Nakuru & Masai Mara (Nairobi to Mombasa)", destination: "Several", transport: "4×4 safari Land Cruiser jeep", image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80", href: "/enquire", days: "15 Days" },
];

const missionTypes = [
  "Youth Ministry Missions",
  "Sports and Culture",
  "Women Empowerment",
  "Slum Evangelism",
  "Church Planting & Evangelism",
  "Leadership/Pastor Training and Conference",
  "Community Development",
  "Education & Teaching",
  "Healthcare & Medical Outreach",
  "Orphan and Child Care",
  "Environmental Conservation",
  "Cultural Exchange",
];

export default function MissionTripsPage() {
  return (
    <div>
      <section className="relative h-64 bg-[#141824] flex items-center justify-center">
        <Image src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=1920&q=80" alt="Mission trip" fill className="object-cover opacity-60" />
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl font-bold">Africa Mission Trips in Kenya</h1>
          <p className="text-amber-100 mt-2">Life-changing short-term mission travel trips with African Retreat Tours</p>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-stone-600 text-lg">
            Whether you&apos;re a seasoned medical practitioner seeking to make a difference or an individual driven by the desire to help, we invite you to stand with us in our mission to deliver healing and hope. Join us in bringing the gift of medical care and service to those who need it most. Together, we can light up the path to a healthier, more hopeful future for underserved Kenya.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-stone-800 mb-4">Types of Mission Work</h2>
        <p className="text-stone-600 mb-6">Together with NGOs, churches, schools, and government entities, we organize memorable mission trips including:</p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-16">
          {missionTypes.map((t) => (
            <li key={t} className="flex items-center gap-2 text-stone-700">
              <span className="text-primary">✓</span> {t}
            </li>
          ))}
        </ul>
        <p className="text-stone-600 mb-12">
          We offer seamless logistics and ground handling: transport, airport transfers, meet & greet at your port of entry, hotel bookings, local flight bookings, and pre & post excursions.
        </p>

        <h2 className="text-2xl font-bold text-stone-800 mb-6">Featured Mission Trips</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {missionTrips.map((s) => (
            <SafariCard key={s.title} {...s} />
          ))}
        </div>

        <div className="text-center">
          <Link href="/enquire" className="inline-block bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-lg transition-colors">
            Enquire about a mission trip
          </Link>
        </div>
      </section>
    </div>
  );
}
