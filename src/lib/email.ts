import emailjs from "@emailjs/browser";
import { format } from "date-fns";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;
const TEMPLATE_OWNER = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_OWNER!;
const TEMPLATE_GUEST = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_GUEST!;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;

export interface BookingEmailData {
  apartmentName: string;
  checkIn: Date;
  checkOut: Date;
  nights: number;
  adults: number;
  children: number;
  total: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  message: string;
}

export async function sendBookingEmails(data: BookingEmailData): Promise<void> {
  const checkInFmt = format(data.checkIn, "dd.MM.yyyy");
  const checkOutFmt = format(data.checkOut, "dd.MM.yyyy");

  const shared = {
    apartment_name: data.apartmentName,
    check_in: checkInFmt,
    check_out: checkOutFmt,
    nights: data.nights.toString(),
    adults: data.adults.toString(),
    children: data.children.toString(),
    total: `${data.total} €`,
    guest_name: data.guestName,
    guest_email: data.guestEmail,
    guest_phone: data.guestPhone,
    guest_message: data.message || "—",
  };

  // 1. Notify the owner (bojanimarija@t-com.me)
  await emailjs.send(
    SERVICE_ID,
    TEMPLATE_OWNER,
    {
      ...shared,
      to_email: "bojanimarija@t-com.me",
      reply_to: data.guestEmail,
    },
    { publicKey: PUBLIC_KEY }
  );

  // 2. Send confirmation to guest
  await emailjs.send(
    SERVICE_ID,
    TEMPLATE_GUEST,
    {
      ...shared,
      to_email: data.guestEmail,
      reply_to: "bojanimarija@t-com.me",
    },
    { publicKey: PUBLIC_KEY }
  );
}
