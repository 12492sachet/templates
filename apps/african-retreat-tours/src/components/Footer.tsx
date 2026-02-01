import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#141824] text-white pt-12 pb-6">
      <div className="container-medium">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-2">African Retreat Tours</h3>
            <p className="text-[#9fa6bc] text-sm max-w-md">
              A leading fully registered & accredited responsible travel company in Kenya specializing in affordable wildlife safaris & life-changing mission trips.
            </p>
          </div>
          <ul className="flex flex-wrap gap-6 list-none mb-0 text-sm font-bold">
            <li><Link href="/" className="text-white hover:text-primary-light">Home</Link></li>
            <li><Link href="/about" className="text-white hover:text-primary-light">About</Link></li>
            <li><Link href="/contact" className="text-white hover:text-primary-light">Contact</Link></li>
            <li><Link href="/faq" className="text-white hover:text-primary-light">FAQ</Link></li>
            <li><Link href="/gallery" className="text-white hover:text-primary-light">Gallery</Link></li>
          </ul>
        </div>
        <hr className="border-[#3e465b] my-4" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-[#9fa6bc]">
          <div className="flex gap-4">
            <a href="https://www.facebook.com/africanretreatKe/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary-light" aria-label="Facebook">Facebook</a>
            <a href="https://www.instagram.com/african_retreat_tours/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary-light" aria-label="Instagram">Instagram</a>
            <a href="https://www.linkedin.com/company/africanretreat" target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary-light" aria-label="LinkedIn">LinkedIn</a>
          </div>
          <p className="mb-0">© {new Date().getFullYear()} African Retreat Tours & Travel Limited. All rights reserved.</p>
        </div>
        <p className="mt-4 text-center text-[#6e7891] text-xs">Licensed by Kenya Tourism Regulatory Authority (TRA) · KATO Member AS/751</p>
      </div>
    </footer>
  );
}
