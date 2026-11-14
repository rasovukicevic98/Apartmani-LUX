import { Apartment } from "./types";
import imageList from "./apartment-images.generated.json";

// Slike se čitaju automatski iz public/images/apartments/<slug>/ (vidi scripts/generate-image-list.mjs).
const FALLBACK_IMAGE = "/images/property/property-1.jpeg";
function imagesFor(slug: string): string[] {
  const list = (imageList as Record<string, string[]>)[slug];
  return list && list.length > 0 ? list : [FALLBACK_IMAGE];
}

export const apartments: Apartment[] = [
  {
    id: "1",
    slug: "apartment-1",
    name: "Apartman 1",
    shortDescription: "Prostrani apartman za 4 osobe sa prekrasnim pogledom na prirodu.",
    description:
      "Udoban i prostrani apartman smješten u srcu prirode. Opremljen svime što vam je potrebno za ugodno boravište. Savršen za porodice ili grupe prijatelja koji žele uživati u miru i tišini Crne Gore.",
    maxAdults: 4,
    maxChildren: 2,
    bedrooms: 2,
    bathrooms: 1,
    size: 55,
    pricePerNight: 60,
    amenities: [
      "WiFi",
      "Parking",
      "Klima uređaj",
      "TV",
      "Kuhinja",
      "Veš mašina",
      "Terasa",
      "Roštilj",
    ],
    images: imagesFor("apartment-1"),
  },
  {
    id: "2",
    slug: "apartment-2",
    name: "Apartman 2",
    shortDescription: "Romantičan apartman za dvoje sa modernim enterijerom.",
    description:
      "Elegantan apartman idealan za parove. Moderno opremljen sa svim sadržajima za udoban boravak. Uživajte u intimnom prostoru okruženom prirodom.",
    maxAdults: 2,
    maxChildren: 1,
    bedrooms: 1,
    bathrooms: 1,
    size: 35,
    pricePerNight: 45,
    amenities: [
      "WiFi",
      "Parking",
      "Klima uređaj",
      "TV",
      "Kuhinja",
      "Terasa",
    ],
    images: imagesFor("apartment-2"),
  },
  {
    id: "3",
    slug: "apartment-3",
    name: "Apartman 3",
    shortDescription: "Veliki porodični apartman sa 3 spavaće sobe.",
    description:
      "Savršen za veće porodice! Ovaj prostrani apartman nudi tri spavaće sobe i sav potreban komfor. Zajednički vrt i roštilj čine ga idealnim mjestom za porodični odmor.",
    maxAdults: 6,
    maxChildren: 3,
    bedrooms: 3,
    bathrooms: 2,
    size: 80,
    pricePerNight: 85,
    amenities: [
      "WiFi",
      "Parking",
      "Klima uređaj",
      "TV",
      "Kuhinja",
      "Veš mašina",
      "Terasa",
      "Roštilj",
      "Dječje igralište",
    ],
    images: imagesFor("apartment-3"),
  },
  {
    id: "4",
    slug: "apartment-4",
    name: "Apartman 4",
    shortDescription: "Prizemni apartman sa direktnim izlazom na vrt.",
    description:
      "Poseban apartman u prizemlju sa direktnim pristupom uređenom vrtu. Idealan za goste koji vole svježinu i prirodu. Opremljen sa svim sadržajima za ugodan odmor.",
    maxAdults: 4,
    maxChildren: 2,
    bedrooms: 2,
    bathrooms: 1,
    size: 50,
    pricePerNight: 55,
    amenities: [
      "WiFi",
      "Parking",
      "TV",
      "Kuhinja",
      "Terasa",
      "Roštilj",
      "Vrt",
    ],
    images: imagesFor("apartment-4"),
  },
];

export function getApartmentBySlug(slug: string): Apartment | undefined {
  return apartments.find((a) => a.slug === slug);
}
