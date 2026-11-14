import Image from "next/image";
import Link from "next/link";
import { Users, BedDouble, Bath, ArrowRight } from "lucide-react";
import { Apartment } from "@/lib/types";

interface Props {
  apartment: Apartment;
}

export default function ApartmentCard({ apartment }: Props) {
  return (
    <Link
      href={`/apartments/${apartment.slug}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-gray-100 flex flex-col"
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={apartment.images[0]}
          alt={`${apartment.name}, Apartmani LUX`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur rounded-full px-3 py-1 text-sm font-bold text-[#8B4513]">
          {apartment.pricePerNight} € / noć
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-lg text-gray-900 mb-1">{apartment.name}</h3>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-1">
          {apartment.shortDescription}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
          <span className="flex items-center gap-1">
            <Users size={15} className="text-[#8B4513]" />
            {apartment.maxAdults + apartment.maxChildren} gostiju
          </span>
          <span className="flex items-center gap-1">
            <BedDouble size={15} className="text-[#8B4513]" />
            {apartment.bedrooms} {apartment.bedrooms === 1 ? "soba" : "sobe"}
          </span>
          <span className="flex items-center gap-1">
            <Bath size={15} className="text-[#8B4513]" />
            {apartment.bathrooms} {apartment.bathrooms === 1 ? "kupatilo" : "kupatila"}
          </span>
        </div>

        <div className="flex items-center gap-1 text-[#8B4513] font-semibold text-sm group-hover:gap-2 transition-all">
          Pogledaj i rezerviši
          <ArrowRight size={15} />
        </div>
      </div>
    </Link>
  );
}
