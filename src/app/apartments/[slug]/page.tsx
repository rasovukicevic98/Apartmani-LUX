import { notFound } from "next/navigation";
import Link from "next/link";
import { apartments, getApartmentBySlug } from "@/lib/apartments";
import { fetchBlockedDates } from "@/lib/calendar";
import {
  BedDouble,
  Bath,
  Users,
  Maximize2,
  Wifi,
  Car,
  ChefHat,
  Tv,
  Wind,
  Flame,
  TreePine,
  Baby,
  CheckCircle,
} from "lucide-react";
import BookingWidget from "@/components/BookingWidget";
import ImageGallery from "@/components/ImageGallery";

// Zauzeti datumi se osvježavaju svakih 15 minuta.
export const revalidate = 900;

interface Props {
  params: Promise<{ slug: string }>;
}

const amenityIcons: Record<string, React.ElementType> = {
  WiFi: Wifi,
  Parking: Car,
  Kuhinja: ChefHat,
  TV: Tv,
  "Klima uređaj": Wind,
  Roštilj: Flame,
  Vrt: TreePine,
  "Dječje igralište": Baby,
  "Veš mašina": CheckCircle,
  Terasa: TreePine,
};

export async function generateStaticParams() {
  return apartments.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const apt = getApartmentBySlug(slug);
  if (!apt) return {};
  return {
    title: `${apt.name} | Apartmani LUX`,
    description: apt.shortDescription,
  };
}

export default async function ApartmentDetailPage({ params }: Props) {
  const { slug } = await params;
  const apt = getApartmentBySlug(slug);
  if (!apt) notFound();

  // Samo datumi idu ka pregledaču, bez linkova i detalja rezervacija.
  const blockedRanges = (await fetchBlockedDates(apt.slug)).map(({ start, end }) => ({
    start,
    end,
  }));

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Back link */}
      <Link
        href="/apartments"
        className="inline-flex items-center gap-1 text-sm text-[#8B4513] hover:underline mb-6"
      >
        ← Svi apartmani
      </Link>

      {/* Title row */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{apt.name}</h1>
          <p className="text-gray-500 mt-1">{apt.shortDescription}</p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold text-[#8B4513]">{apt.pricePerNight} €</p>
          <p className="text-sm text-gray-400">po noći</p>
        </div>
      </div>

      {/* Image gallery */}
      <ImageGallery images={apt.images} name={apt.name} />

      {/* Main content + booking widget */}
      <div className="mt-10 grid lg:grid-cols-3 gap-10">
        {/* Left: details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Quick stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: Users, label: "Odrasli", value: `do ${apt.maxAdults}` },
              { icon: Baby, label: "Djeca", value: `do ${apt.maxChildren}` },
              { icon: BedDouble, label: "Spavaće sobe", value: apt.bedrooms },
              { icon: Bath, label: "Kupatila", value: apt.bathrooms },
              { icon: Maximize2, label: "Površina", value: `${apt.size} m²` },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="bg-[#F5F0EB] rounded-xl p-4 flex flex-col items-center text-center gap-1"
              >
                <Icon size={22} className="text-[#8B4513]" />
                <p className="text-xs text-gray-500">{label}</p>
                <p className="font-bold text-gray-900">{value}</p>
              </div>
            ))}
          </div>

          {/* Description */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">O apartmanu</h2>
            <p className="text-gray-600 leading-relaxed">{apt.description}</p>
          </div>

          {/* Amenities */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Sadržaji</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {apt.amenities.map((amenity) => {
                const Icon = amenityIcons[amenity] ?? CheckCircle;
                return (
                  <div key={amenity} className="flex items-center gap-2 text-gray-700">
                    <Icon size={18} className="text-[#8B4513] shrink-0" />
                    <span className="text-sm">{amenity}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* House rules */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Kućni red</h2>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• Check-in: od 14:00</li>
              <li>• Check-out: do 11:00</li>
              <li>• Pušenje nije dozvoljeno unutra</li>
              <li>• Kućni ljubimci — pitajte unaprijed</li>
              <li>• Noćna tišina od 23:00</li>
            </ul>
          </div>
        </div>

        {/* Right: booking widget */}
        <div className="lg:col-span-1">
          <div className="sticky top-20">
            <BookingWidget
              apartment={apt}
              blockedRanges={blockedRanges}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
