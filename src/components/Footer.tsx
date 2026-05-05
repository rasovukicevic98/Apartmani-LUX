import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#2C1A0E] text-white mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold text-lg text-[#D4A853] mb-3">Apartmani LUX</h3>
          <p className="text-gray-300 text-sm leading-relaxed">
            Udobni apartmani za iznajmljivanje okruženi prekrasnom crnogorskom
            prirodom. Vaš savršen odmor počinje ovdje.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg text-[#D4A853] mb-3">Brzi linkovi</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link href="/" className="hover:text-white transition-colors">Početna</Link></li>
            <li><Link href="/apartments" className="hover:text-white transition-colors">Apartmani</Link></li>
            <li><Link href="/#about" className="hover:text-white transition-colors">O nama</Link></li>
            <li><Link href="/#contact" className="hover:text-white transition-colors">Kontakt</Link></li>
          </ul>
        </div>

        <div id="contact">
          <h3 className="font-bold text-lg text-[#D4A853] mb-3">Kontakt</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-[#D4A853] shrink-0" />
              <a href="tel:+38769480030" className="hover:text-white transition-colors">
                +387 69 480 030
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-[#D4A853] shrink-0" />
              <a href="mailto:bojanimarija@t-com.me" className="hover:text-white transition-colors">
                bojanimarija@t-com.me
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="text-[#D4A853] shrink-0 mt-0.5" />
              <span>Crna Gora (Montenegro)</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 text-center py-4 text-xs text-gray-400">
        © {new Date().getFullYear()} Apartmani LUX. Sva prava zadržana.
      </div>
    </footer>
  );
}
