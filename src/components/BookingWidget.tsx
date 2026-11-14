"use client";

import { useState, useMemo } from "react";
import { DayPicker, DateRange } from "react-day-picker";
import "react-day-picker/style.css";
import { format, differenceInCalendarDays, startOfDay, addDays } from "date-fns";
import { srLatn } from "date-fns/locale";
import { Users, Baby, Calendar, Phone, Mail, User, MessageSquare, Send, CheckCircle2 } from "lucide-react";
import { Apartment } from "@/lib/types";

/** Zauzeti period, datumi "yyyy-MM-dd"; `end` je dan odjave i nije zauzet. */
interface BlockedDates {
  start: string;
  end: string;
}

interface Props {
  apartment: Apartment;
  blockedRanges: BlockedDates[];
}

type Step = "dates" | "guests" | "contact" | "success";

function toKey(d: Date) {
  return format(d, "yyyy-MM-dd");
}

export default function BookingWidget({ apartment, blockedRanges }: Props) {
  const [step, setStep] = useState<Step>("dates");
  const [range, setRange] = useState<DateRange | undefined>();
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const nights =
    range?.from && range?.to
      ? differenceInCalendarDays(range.to, range.from)
      : 0;
  const total = nights * apartment.pricePerNight;

  /** Da li je noć koja počinje ovog dana već zauzeta. */
  const isNightBooked = useMemo(() => {
    return (day: Date) => {
      const key = toKey(day);
      return blockedRanges.some((r) => key >= r.start && key < r.end);
    };
  }, [blockedRanges]);

  /** Da li su sve noći od dolaska do odlaska slobodne. */
  function nightsFree(from: Date, to: Date) {
    for (let d = startOfDay(from); d < startOfDay(to); d = addDays(d, 1)) {
      if (isNightBooked(d)) return false;
    }
    return true;
  }

  function isDayDisabled(day: Date): boolean {
    const d = startOfDay(day);
    if (d < startOfDay(new Date())) return true;
    // Dok gost bira dan odlaska, dozvoli i dan kad počinje sljedeća rezervacija.
    // (react-day-picker nakon prvog klika daje from === to ili to prazno)
    const pickingCheckout =
      range?.from && (!range.to || range.to.getTime() === range.from.getTime());
    if (pickingCheckout && range?.from && d > startOfDay(range.from)) {
      return !nightsFree(range.from, d);
    }
    return isNightBooked(d);
  }

  function handleRangeSelect(r: DateRange | undefined) {
    if (!r) { setRange(undefined); return; }
    if (r.from && r.to && !nightsFree(r.from, r.to)) {
      setRange({ from: r.to, to: undefined });
      return;
    }
    setRange(r);
  }

  function buildMailtoLink() {
    const checkIn = range?.from ? format(range.from, "dd.MM.yyyy") : "";
    const checkOut = range?.to ? format(range.to, "dd.MM.yyyy") : "";
    const subject = `Rezervacija: ${apartment.name} (${checkIn} – ${checkOut})`;
    const body = [
      `Ime i prezime: ${name}`,
      `Telefon: ${phone}`,
      `Email: ${email}`,
      ``,
      `Apartman: ${apartment.name}`,
      `Check-in: ${checkIn}`,
      `Check-out: ${checkOut}`,
      `Noći: ${nights}`,
      `Odrasli: ${adults}`,
      `Djeca: ${children}`,
      `Ukupno: ${total} €`,
      ``,
      message ? `Napomena: ${message}` : "",
    ]
      .filter((l) => l !== undefined)
      .join("\n");
    return `mailto:bojanimarija@t-com.me?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      window.location.href = buildMailtoLink();
      setSubmitting(false);
      setStep("success");
    }, 600);
  }

  const canContinueDates = range?.from && range?.to && nights > 0;
  const canContinueGuests = adults >= 1;

  if (step === "success") {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 shadow-md p-6 text-center space-y-4">
        <CheckCircle2 size={52} className="text-green-500 mx-auto" />
        <h3 className="text-xl font-bold text-gray-900">Hvala vam!</h3>
        <p className="text-gray-500 text-sm">
          Otvorit će se vaš email klijent s popunjenim podacima rezervacije. Pošaljite
          email i mi ćemo vam se javiti u najkraćem mogućem roku.
        </p>
        <button
          onClick={() => { setStep("dates"); setRange(undefined); }}
          className="text-[#8B4513] text-sm underline"
        >
          Nova rezervacija
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
      {/* Price header */}
      <div className="bg-[#8B4513] text-white px-5 py-4">
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold">{apartment.pricePerNight} €</span>
          <span className="text-white/70 text-sm">/ noć</span>
        </div>
        {nights > 0 && (
          <p className="text-white/80 text-sm mt-1">
            {nights} {nights === 1 ? "noć" : "noći"} × {apartment.pricePerNight} € ={" "}
            <strong>{total} €</strong>
          </p>
        )}
      </div>

      {/* Step indicator */}
      <div className="flex border-b border-gray-100">
        {(["dates", "guests", "contact"] as Step[]).map((s, i) => {
          const labels = ["Datumi", "Gosti", "Kontakt"];
          const active = step === s;
          const done =
            (s === "dates" && (step === "guests" || step === "contact")) ||
            (s === "guests" && step === "contact");
          return (
            <button
              key={s}
              className={`flex-1 py-3 text-xs font-semibold transition-colors ${
                active ? "text-[#8B4513] border-b-2 border-[#8B4513]" : done ? "text-green-600" : "text-gray-400"
              }`}
              onClick={() => {
                if (done || active) setStep(s);
              }}
            >
              {i + 1}. {labels[i]}
            </button>
          );
        })}
      </div>

      <div className="p-4">
        {/* ── Step 1: Date picker ── */}
        {step === "dates" && (
          <div>
            <p className="text-sm text-gray-500 mb-3 flex items-center gap-1">
              <Calendar size={14} /> Odaberite datume dolaska i odlaska
            </p>
            <DayPicker
              mode="range"
              selected={range}
              onSelect={handleRangeSelect}
              disabled={isDayDisabled}
              locale={srLatn}
              numberOfMonths={1}
            />
            {range?.from && range?.to && (
              <div className="mt-2 p-3 bg-[#F5F0EB] rounded-lg text-sm text-gray-700">
                <strong>{format(range.from, "dd.MM.yyyy")}</strong> →{" "}
                <strong>{format(range.to, "dd.MM.yyyy")}</strong>
                <span className="ml-2 text-[#8B4513] font-semibold">
                  ({nights} {nights === 1 ? "noć" : "noći"})
                </span>
              </div>
            )}
            <button
              disabled={!canContinueDates}
              onClick={() => setStep("guests")}
              className="mt-4 w-full bg-[#8B4513] disabled:bg-gray-200 disabled:text-gray-400 text-white font-semibold py-3 rounded-xl transition-colors hover:bg-[#6B3410]"
            >
              Dalje: odabir gostiju →
            </button>
          </div>
        )}

        {/* ── Step 2: Guests ── */}
        {step === "guests" && (
          <div className="space-y-5">
            <p className="text-sm text-gray-500 flex items-center gap-1">
              <Users size={14} /> Broj gostiju (maks. odraslih: {apartment.maxAdults}, djece: {apartment.maxChildren})
            </p>

            <GuestCounter
              icon={<Users size={18} className="text-[#8B4513]" />}
              label="Odrasli"
              sublabel="13+ godina"
              value={adults}
              min={1}
              max={apartment.maxAdults}
              onChange={setAdults}
            />
            <GuestCounter
              icon={<Baby size={18} className="text-[#8B4513]" />}
              label="Djeca"
              sublabel="0–12 godina"
              value={children}
              min={0}
              max={apartment.maxChildren}
              onChange={setChildren}
            />

            <div className="bg-[#F5F0EB] rounded-lg p-3 text-sm text-gray-600 space-y-1">
              <p>📅 Check-in: <strong>{range?.from ? format(range.from, "dd.MM.yyyy") : "—"}</strong></p>
              <p>📅 Check-out: <strong>{range?.to ? format(range.to, "dd.MM.yyyy") : "—"}</strong></p>
              <p>🌙 Noći: <strong>{nights}</strong></p>
              <p>💶 Ukupno: <strong>{total} €</strong></p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setStep("dates")}
                className="flex-1 border border-gray-300 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors"
              >
                ← Nazad
              </button>
              <button
                disabled={!canContinueGuests}
                onClick={() => setStep("contact")}
                className="flex-1 bg-[#8B4513] disabled:bg-gray-200 disabled:text-gray-400 text-white font-semibold py-3 rounded-xl transition-colors hover:bg-[#6B3410]"
              >
                Dalje →
              </button>
            </div>
          </div>
        )}

        {/* ── Step 3: Contact ── */}
        {step === "contact" && (
          <form onSubmit={handleSubmit} className="space-y-3">
            <p className="text-sm text-gray-500 flex items-center gap-1">
              <Send size={14} /> Unesite vaše kontakt podatke
            </p>

            <FormField
              icon={<User size={16} className="text-gray-400" />}
              placeholder="Ime i prezime *"
              value={name}
              onChange={setName}
              required
            />
            <FormField
              icon={<Mail size={16} className="text-gray-400" />}
              placeholder="Email adresa *"
              value={email}
              onChange={setEmail}
              type="email"
              required
            />
            <FormField
              icon={<Phone size={16} className="text-gray-400" />}
              placeholder="Broj telefona *"
              value={phone}
              onChange={setPhone}
              type="tel"
              required
            />
            <div className="relative">
              <MessageSquare size={16} className="text-gray-400 absolute left-3 top-3" />
              <textarea
                placeholder="Napomena (opcionalno)"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#8B4513] resize-none"
              />
            </div>

            <div className="bg-[#F5F0EB] rounded-lg p-3 text-sm text-gray-600 space-y-1">
              <p>📅 {range?.from ? format(range.from, "dd.MM.yyyy") : ""} → {range?.to ? format(range.to, "dd.MM.yyyy") : ""}</p>
              <p>👥 {adults} odraslih, {children} djece</p>
              <p className="font-semibold text-[#8B4513]">💶 Ukupno: {total} €</p>
            </div>

            <p className="text-xs text-gray-400">
              Klikom na „Pošalji upit“ otvorit će se vaš email klijent s popunjenim
              podacima. Rezervacija je potvrđena kad od nas primite odgovor.
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setStep("guests")}
                className="flex-1 border border-gray-300 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors"
              >
                ← Nazad
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 bg-[#8B4513] disabled:bg-gray-300 text-white font-semibold py-3 rounded-xl transition-colors hover:bg-[#6B3410] flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                ) : (
                  <>
                    <Send size={15} /> Pošalji upit
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Direct phone CTA */}
      <div className="border-t border-gray-100 px-5 py-3 text-center">
        <p className="text-xs text-gray-400 mb-1">Ili nas nazovite direktno</p>
        <a
          href="tel:+38769480030"
          className="text-[#8B4513] font-bold text-sm hover:underline"
        >
          +387 69 480 030
        </a>
      </div>
    </div>
  );
}

/* ── Sub-components ── */

function GuestCounter({
  icon,
  label,
  sublabel,
  value,
  min,
  max,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  sublabel: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
      <div className="flex items-center gap-2">
        {icon}
        <div>
          <p className="font-medium text-sm text-gray-800">{label}</p>
          <p className="text-xs text-gray-400">{sublabel}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="w-8 h-8 rounded-full border border-gray-300 disabled:opacity-30 hover:border-[#8B4513] text-lg font-bold flex items-center justify-center leading-none"
        >
          −
        </button>
        <span className="w-6 text-center font-semibold">{value}</span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          className="w-8 h-8 rounded-full border border-gray-300 disabled:opacity-30 hover:border-[#8B4513] text-lg font-bold flex items-center justify-center leading-none"
        >
          +
        </button>
      </div>
    </div>
  );
}

function FormField({
  icon,
  placeholder,
  value,
  onChange,
  type = "text",
  required,
}: {
  icon: React.ReactNode;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2">{icon}</span>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#8B4513]"
      />
    </div>
  );
}
