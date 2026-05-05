export interface Apartment {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  maxAdults: number;
  maxChildren: number;
  bedrooms: number;
  bathrooms: number;
  size: number; // m²
  pricePerNight: number; // EUR
  amenities: string[];
  images: string[]; // paths under /images/apartments/<slug>/
  googleCalendarIcalUrl: string; // iCal URL from Google Calendar
}

export interface BookingFormData {
  checkIn: Date;
  checkOut: Date;
  adults: number;
  children: number;
  name: string;
  email: string;
  phone: string;
  message: string;
}
