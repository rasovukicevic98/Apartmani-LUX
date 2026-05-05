import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Apartmani LUX | Odmor u Crnoj Gori",
  description:
    "Udobni apartmani za iznajmljivanje u Crnoj Gori, okruženi prekrasnom prirodom. Savršeno mjesto za porodični odmor ili romantičan bijeg od gradske vreve.",
  openGraph: {
    title: "Apartmani LUX — Crna Gora",
    description: "Udobni apartmani za iznajmljivanje u Crnoj Gori, okruženi prekrasnom prirodom.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bs" className="h-full">
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
