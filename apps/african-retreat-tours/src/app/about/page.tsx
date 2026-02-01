import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "About Us | African Retreat Tours",
  description: "African Retreat Tours & Travel Limited - premier Kenya-based safari operator. 30+ years experience in wildlife safaris and mission trips.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="relative h-64 bg-[#141824] flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&q=80"
          alt="African safari"
          fill
          className="object-cover opacity-60"
        />
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl font-bold">About Us</h1>
          <p className="text-white/90 mt-2">African Retreat Tours & Travel Limited</p>
        </div>
      </section>

      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl font-bold text-stone-800 mb-4">Welcome to African Retreat Tours</h2>
        <p className="text-stone-600 mb-6">
          <strong>African Retreat Tours & Travel Limited</strong> is a premier Kenya-based African safari tour operator that specializes in{" "}
          <strong>affordable wildlife safaris</strong> and <strong>life-changing short-term mission travel trips</strong> in Kenya & East Africa.
        </p>
        <p className="text-stone-600 mb-6">
          We are a passionate team of safari experts, conservation advocates, and mission-driven travelers dedicated to curating unforgettable journeys across Kenya and East Africa. Born from a love for Africa&apos;s wild spaces and its people, we design safaris that go beyond game drives—connecting travelers with grassroots initiatives, indigenous cultures, and conservation projects.
        </p>

        <h3 className="text-xl font-bold text-stone-800 mt-10 mb-3">Our Mission</h3>
        <p className="text-stone-600 mb-6">
          We believe in the power of <strong>compassionate service</strong> and <strong>ethical tourism</strong>. Our main goal is to blend transformative African wildlife safari experiences in Kenya with meaningful community engagement, fostering conservation and cultural exchange in Africa&apos;s most iconic landscapes.
        </p>
        <p className="text-stone-600 mb-6">
          To inspire transformative journeys that connect travelers with Kenya&apos;s breathtaking wildlife, vibrant cultures, and pristine landscapes while fostering sustainable tourism, conservation, and community empowerment.
        </p>

        <h3 className="text-xl font-bold text-stone-800 mt-10 mb-3">Why Book With Us</h3>
        <p className="text-stone-600 mb-6">
          With a combined experience of <strong>30 years</strong> in organizing mission trips and wildlife safaris in Kenya & East Africa, African Retreat Tours stands as a distinguished family-owned business firmly grounded in Christian principles. We specialize in curating bespoke tours and orchestrating short-term journeys to the beautiful continent of Africa. Our purpose transcends mere travel; it is a means for forging connections, fostering spiritual growth, and igniting a ripple effect of positive change.
        </p>

        <div className="mt-12 flex flex-wrap gap-4">
<Link href="/services" className="bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-lg transition-colors">
          Our Services
          </Link>
          <Link href="/enquire" className="border-2 border-primary text-primary hover:bg-primary-subtle font-semibold px-6 py-3 rounded-lg transition-colors">
            Enquire Now
          </Link>
        </div>
      </section>
    </div>
  );
}
