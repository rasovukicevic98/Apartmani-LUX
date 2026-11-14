import { apartments } from "@/lib/apartments";
import ApartmentCard from "@/components/ApartmentCard";
import { BedDouble, Users } from "lucide-react";

export const metadata = {
  title: "Svi apartmani | Apartmani LUX",
  description: "Pregledajte sve naše apartmane i pronađite savršen smještaj za vaš odmor.",
};

export default function ApartmentsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-10">
        <p className="text-[#8B4513] font-semibold uppercase tracking-wider text-sm mb-2">
          Smještaj
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Naši apartmani
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto">
          Odaberite apartman koji odgovara vašim potrebama. Za svaki apartman
          možete pogledati kalendar slobodnih termina.
        </p>
      </div>

      {/* Stats bar */}
      <div className="flex flex-wrap gap-4 justify-center mb-10">
        <div className="bg-[#F5F0EB] rounded-xl px-6 py-3 flex items-center gap-2 text-sm font-medium text-gray-700">
          <BedDouble size={18} className="text-[#8B4513]" />
          {apartments.length} apartmana
        </div>
        <div className="bg-[#F5F0EB] rounded-xl px-6 py-3 flex items-center gap-2 text-sm font-medium text-gray-700">
          <Users size={18} className="text-[#8B4513]" />
          Do {Math.max(...apartments.map((a) => a.maxAdults + a.maxChildren))} gostiju
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {apartments.map((apt) => (
          <ApartmentCard key={apt.id} apartment={apt} />
        ))}
      </div>

      {/* Info note */}
      <div className="mt-12 bg-blue-50 border border-blue-100 rounded-xl p-5 text-sm text-blue-700 text-center">
        Kalendar dostupnosti se automatski usklađuje sa Booking.com i Airbnb rezervacijama. Zauzeti datumi su posivljeni i ne mogu se odabrati.
        Za pitanja kontaktirajte nas na{" "}
        <a href="tel:+38769480030" className="font-semibold underline">
          +387 69 480 030
        </a>
        .
      </div>
    </div>
  );
}
