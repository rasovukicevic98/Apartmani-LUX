import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, Users, Calendar, CheckCircle } from "lucide-react";
import { apartments } from "@/lib/apartments";
import ApartmentCard from "@/components/ApartmentCard";
import PropertyGallery from "@/components/PropertyGallery";

const propertyImages = [
  // imanje-4 i imanje-10 nisu uključene jer su skoro iste kao property-1 i imanje-1
  { src: "/images/property/property-1.jpeg", alt: "Kuće Apartmana LUX sa crvenim krovovima ispod šumovitog brda" },
  { src: "/images/property/imanje-1.jpeg", alt: "Kuće sa crvenim krovovima i drvenom ogradom uz put" },
  { src: "/images/property/imanje-2.jpeg", alt: "Prilazni put do apartmana okružen zelenilom" },
  { src: "/images/property/imanje-5.jpeg", alt: "Drvena sjenica i drvena kuća na travnjaku" },
  { src: "/images/property/imanje-6.jpeg", alt: "Sjenica na prostranom travnjaku" },
  { src: "/images/property/imanje-7.jpeg", alt: "Drvena kuća sa terasom i uređen travnjak" },
  { src: "/images/property/imanje-8.jpeg", alt: "Sjenica sa klupama okružena mladim drvećem" },
  { src: "/images/property/imanje-9.jpeg", alt: "Bijela kuća uz put kroz imanje" },
  { src: "/images/property/imanje-11.jpeg", alt: "Staza i ograda uz drvenu kuću sa crvenim krovom" },
  { src: "/images/property/imanje-12.jpeg", alt: "Natkriveni parking za goste" },
  { src: "/images/property/imanje-13.jpeg", alt: "Drvored i parking uz drvenu ogradu" },
  { src: "/images/property/imanje-14.jpeg", alt: "Drvena kuća i staza kroz travnjak" },
];

const features = [
  { icon: MapPin, title: "Odlična lokacija", desc: "U srcu prirode, daleko od gradske vreve" },
  { icon: Star, title: "Vrhunska usluga", desc: "Posvećeni smo vašem komforu i zadovoljstvu" },
  { icon: Users, title: "Za sve generacije", desc: "Idealno za parove, porodice i grupe" },
  { icon: Calendar, title: "Online rezervacija", desc: "Jednostavna rezervacija s pregledom dostupnosti" },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative h-[70vh] min-h-[420px] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/property/property-1.jpeg"
          alt="Apartmani LUX, kuće sa crvenim krovovima okružene prirodom"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 text-center text-white px-4 max-w-3xl mx-auto">
          <p className="text-[#D4A853] font-semibold tracking-widest uppercase text-sm mb-3">
            Dobrodošli u
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Apartmane LUX
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
            Udobni apartmani okruženi prekrasnom crnogorskom prirodom.
            Savršen odmor za vas i vašu porodicu.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/apartments"
              className="bg-[#8B4513] hover:bg-[#6B3410] text-white font-semibold px-8 py-3 rounded-lg transition-colors text-lg"
            >
              Pregledaj apartmane
            </Link>
            <Link
              href="/#about"
              className="bg-white/20 hover:bg-white/30 backdrop-blur text-white font-semibold px-8 py-3 rounded-lg transition-colors text-lg border border-white/30"
            >
              Saznaj više
            </Link>
          </div>
        </div>
      </section>

      {/* ── Feature strip ── */}
      <section className="bg-[#8B4513] text-white py-8">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center text-center gap-2">
              <Icon size={28} className="text-[#D4A853]" />
              <p className="font-semibold text-sm md:text-base">{title}</p>
              <p className="text-xs text-white/75 hidden md:block">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="max-w-6xl mx-auto px-4 py-16 scroll-mt-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#8B4513] font-semibold uppercase tracking-wider text-sm mb-2">O nama</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-5 text-gray-900">
              Vaš dom daleko od doma
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Apartmani LUX su oaza mira i komfora smještena u bajkovitom crnogorskom
              pejzažu. Nudimo četiri pažljivo uređena apartmana različitih veličina —
              savršena za svaku vrstu posjete.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Uređeni vrt, gazebo s roštiljem i mirna okolina čine ovaj smještaj idealnim
              mjestom za opuštanje, porodični odmor ili romantično bekstvo od svakodnevice.
            </p>
            <ul className="space-y-2">
              {[
                "Besplatan WiFi i parking",
                "Potpuno opremljene kuhinje",
                "Zajednički vrt i roštilj",
                "Okruženi prirodom",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-gray-700">
                  <CheckCircle size={18} className="text-[#8B4513] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {propertyImages.slice(0,3).map((img, i) => (
              <div
                key={img.src}
                className={`relative rounded-xl overflow-hidden ${
                  i === 0 ? "col-span-2 h-52" : "h-40"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Property gallery ── */}
      <section className="bg-[#F5F0EB] py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-[#8B4513] font-semibold uppercase tracking-wider text-sm mb-2">Galerija</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Naše imanje</h2>
          </div>
          <PropertyGallery images={propertyImages} limit={6} />
        </div>
      </section>

      {/* ── Apartments preview ── */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <p className="text-[#8B4513] font-semibold uppercase tracking-wider text-sm mb-2">Smještaj</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Naši apartmani</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Odaberite apartman koji odgovara vašim potrebama i pošaljite upit za rezervaciju online.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {apartments.map((apt) => (
            <ApartmentCard key={apt.id} apartment={apt} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/apartments"
            className="inline-block bg-[#8B4513] hover:bg-[#6B3410] text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Pogledaj sve apartmane
          </Link>
        </div>
      </section>

      {/* ── Location map ── */}
      <section className="bg-[#F5F0EB] py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-[#8B4513] font-semibold uppercase tracking-wider text-sm mb-2">Lokacija</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Kako nas pronaći</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Smješteni smo u Crnoj Gori, lako dostupni i okruženi prirodom.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2926.2980479183466!2d19.525302911854727!3d42.82431760552441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134d7d0462139d63%3A0xf070ac44ecc357c!2sApartments%20Lux!5e0!3m2!1sen!2srs!4v1777981099207!5m2!1sen!2srs"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Apartmani LUX lokacija"
            />
          </div>
          <div className="mt-4 flex justify-center text-sm">
            <a
              href="https://maps.google.com/?q=42.82443170552313,19.527872468027223"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 hover:border-[#8B4513] hover:text-[#8B4513] transition-colors text-gray-600"
            >
              📍 Otvori u Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[#8B4513] text-white py-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Planirajte svoj odmor</h2>
          <p className="text-white/80 text-lg mb-8">
            Rezervišite vaš apartman danas i osigurajte nezaboravan odmor u prirodi.
          </p>
          <Link
            href="/apartments"
            className="inline-block bg-[#D4A853] hover:bg-[#c49843] text-[#2C1A0E] font-bold px-10 py-4 rounded-lg transition-colors text-lg"
          >
            Rezerviši sada
          </Link>
        </div>
      </section>
    </>
  );
}
