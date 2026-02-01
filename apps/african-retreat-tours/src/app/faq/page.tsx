import Link from "next/link";

export const metadata = {
  title: "FAQ & Travel Info | African Retreat Tours",
  description: "Frequently asked questions about mission trips and wildlife safaris in Kenya. Safety, packing, payment, vehicles, and more.",
};

const faqs = [
  {
    q: "What is an African mission trip in Kenya?",
    a: "A mission trip to Kenya involves traveling to the country to serve and support local communities through various activities, often with a religious or humanitarian focus. These trips can range from a few weeks to several months.",
  },
  {
    q: "What kind of work can I be involved in during my African mission trip?",
    a: "The work varies: Community Development (building schools, hospitals, clean water); Education (teaching, tutoring); Healthcare (medical outreaches, training); Orphan and Child Care; Evangelism and Ministry; Environmental Conservation; Social Issues Awareness; Cultural Exchange.",
  },
  {
    q: "Are mission trips to Kenya safe?",
    a: "Safety varies by location. It's crucial to be aware of your surroundings. Some areas near borders with Somalia, Ethiopia, and South Sudan are high-risk. Crime can occur. Avoid walking after dark, be vigilant in crowded areas, and follow your mission organization leaders' guidance.",
  },
  {
    q: "What are some important things to keep in mind?",
    a: "Be flexible and adaptable; manage expectations and focus on serving; get adequate rest; stay hydrated and protect yourself from the sun; be aware of your surroundings; build relationships with your team and local people; pack lightly; leave valuables at home.",
  },
  {
    q: "How do I prepare culturally for my Africa mission trip / safari?",
    a: "Research Kenyan culture, customs, and etiquette. Dress modestly, respect local traditions, and be aware of non-verbal communication.",
  },
  {
    q: "Why should I book with African Retreat Tours?",
    a: "With 30+ years of experience in mission trips and wildlife safaris in Kenya & East Africa, we are a family-owned business grounded in Christian principles. We specialize in bespoke tours and short-term journeys, forging connections and positive change.",
  },
  {
    q: "What vehicles does African Retreat Tours use?",
    a: "We offer 7-seater mini-vans, 4×4 Toyota Land Cruiser, luxury 25–33 seater bus, safari minivan (up to 8 passengers), Toyota Prado, and RAV4. All with driver-guides. Safari vans have pop-up roofs and UHF radio.",
  },
  {
    q: "What payment options are available?",
    a: "We accept online credit card, direct SWIFT banking, PayPal (extra charges), cheques, and PDQ credit card (21 days before safari). Bank transfers take 2–5 days. Card/online payments may incur 3–6% per transaction.",
  },
  {
    q: "What do I pack for my Kenyan mission trip?",
    a: "Passport, spending money, document copies, Bible, camera, power adapter, flashlight, pen and notebook, toiletries, medications, sunscreen, hat, reusable water bottle, quick-drying towels. Modest clothing (long pants, long-sleeved shirts, below-knee skirts for women). Sturdy walking shoes.",
  },
  {
    q: "Who can go on your mission trips?",
    a: "Most trips are open to adults and youth (sometimes with a parent or guardian). Some are for church groups, medical professionals, construction teams, or other specialized groups.",
  },
];

export default function FAQPage() {
  return (
    <div>
      <section className="bg-[#141824] py-16 text-center text-white">
        <h1 className="text-4xl font-bold">Frequently Asked Questions</h1>
        <p className="text-white/90 mt-2 max-w-xl mx-auto px-4">Planning a mission trip or safari? Find answers here.</p>
      </section>

      <section className="py-16 max-w-3xl mx-auto px-4 sm:px-6">
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-xl border border-amber-100 p-6 shadow-sm">
              <h3 className="font-bold text-stone-800 mb-2">{faq.q}</h3>
              <p className="text-stone-600 text-sm">{faq.a}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/enquire" className="inline-block bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-lg transition-colors">
            Enquire now
          </Link>
        </div>
      </section>
    </div>
  );
}
