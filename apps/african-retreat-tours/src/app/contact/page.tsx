import Link from "next/link";

export const metadata = {
  title: "Contact Us | African Retreat Tours",
  description: "Get in touch with African Retreat Tours. Nairobi office, email, phone, WhatsApp. Windsor House, 3rd Floor, Suite 309.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="bg-[#141824] py-16 text-center text-white">
        <h1 className="text-4xl font-bold">Contact Us</h1>
        <p className="text-amber-100 mt-2 max-w-xl mx-auto px-4">We&apos;re here to help plan your safari or mission trip.</p>
      </section>

      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-xl font-bold text-stone-800 mb-4">Location & Contacts</h2>
            <address className="text-stone-600 not-italic space-y-3">
              <p className="font-medium text-stone-800">African Retreat Tours & Travel Limited</p>
              <p>Windsor House, 3rd Floor, Suite 309</p>
              <p>Nairobi, Kenya</p>
            </address>
            <div className="mt-6 space-y-2">
              <p className="font-medium text-stone-800">Email</p>
              <a href="mailto:info@africanretreattours.com" className="text-primary hover:underline block">info@africanretreattours.com</a>
              <a href="mailto:sales@africanretreattours.com" className="text-primary hover:underline block">sales@africanretreattours.com</a>
              <a href="mailto:africanretreattours@gmail.com" className="text-primary hover:underline block">africanretreattours@gmail.com</a>
            </div>
            <div className="mt-6 space-y-2">
              <p className="font-medium text-stone-800">Phone / WhatsApp</p>
              <a href="tel:+254712884773" className="text-primary hover:underline block">+254 712 884 773</a>
              <a href="tel:+254716884773" className="text-primary hover:underline block">+254 716 884 773</a>
              <a href="tel:+254733884773" className="text-primary hover:underline block">+254 733 884 773</a>
              <a href="https://wa.me/254716884773" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline block">WhatsApp</a>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-stone-800 mb-4">Quick Trip Request</h2>
            <p className="text-stone-600 mb-6">Tell us your preferred dates, group size, and interests. We&apos;ll send you a tailored quote.</p>
            <Link href="/enquire" className="inline-block bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-lg transition-colors">
              Fill enquiry form
            </Link>
            <div className="mt-8">
              <h3 className="font-bold text-stone-800 mb-2">Social</h3>
              <div className="flex gap-4">
                <a href="https://www.facebook.com/africanretreatKe/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Facebook</a>
                <a href="https://www.instagram.com/african_retreat_tours/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Instagram</a>
                <a href="https://www.linkedin.com/company/africanretreat" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">LinkedIn</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
