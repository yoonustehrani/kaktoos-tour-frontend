"use client";

import React, { useState } from "react";
import {
  Calendar,
  Plane,
  Moon,
  MapPin,
  Star,
  Check,
  Phone,
  Bus,
  Compass,
  Utensils,
  ChevronLeft,
  Home,
  Package,
  Images,
  Sparkles,
} from "lucide-react";

// --- Types ---
interface HotelItem {
  id: string;
  city: string;
  nights: number;
  name: string;
  stars: number;
  mealPlan: string;
  locationNote?: string;
  image: string;
  transferNoteToNext?: string;
}

interface PackagePriceTiers {
  double: number; // دو تخته
  single: number; // یک تخته
  childWithBed: number; // کودک با تخت
  childNoBed: number; // کودک بدون تخت
  infant: number; // نوزاد (زیر ۲ سال)
}

interface TourPackage {
  id: string;
  title: string;
  subtitle: string;
  hotels: HotelItem[];
  prices: PackagePriceTiers;
}

interface DepartureDate {
  id: string;
  label: string;
  isCheapest?: boolean;
  startingPrice: number;
  packages: TourPackage[];
}

// --- Mock Data (Multi-Destination Tour: Shiraz + Isfahan) ---
const TOUR_DATA = {
  code: "SH-IS-505",
  title: "تور هوایی ترکیبی شیراز + اصفهان - ۵ شب",
  subtitle: "(۳ شب شیراز + ۲ شب اصفهان)",
  rating: 4.9,
  reviewsCount: 36,
  airline: "پرواز ماهان",
  durationText: "۵ شب و ۶ روز",
  highlights: [
    { icon: Plane, label: "پرواز ماهان" },
    { icon: Moon, label: "۵ شب و ۶ روز" },
    { icon: Compass, label: "۲ گشت شهری کامل" },
    { icon: Bus, label: "ترانسفر فرودگاهی و بین‌شهری" },
  ],
  gallery: [
    "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1580837119756-563d608dd119?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1570939274717-7eda259b50ed?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=600&q=80",
  ],
  extraPhotosCount: 12,
  includedServices: [
    "پرواز رفت و برگشت ماهان",
    "۵ شب اقامت در هتل‌های منتخب با صبحانه",
    "ترانسفر فرودگاهی و بین‌شهری",
    "گشت‌های شهری با راهنمای مجرب",
    "بیمه مسافرتی کامل",
  ],
  departures: [
    {
      id: "dep-1",
      label: "سه‌شنبه ۲۴ آذر - دوشنبه ۳۰ آذر",
      isCheapest: true,
      startingPrice: 4800000,
      packages: [
        {
          id: "pkg-1",
          title: "پکیج ۱ (اقتصادی - هتل‌های ۳ ستاره)",
          subtitle: "۳ شب شیراز + ۲ شب اصفهان",
          hotels: [
            {
              id: "h-1",
              city: "شیراز",
              nights: 3,
              name: "هتل ۳ ستاره سعدی",
              stars: 3,
              mealPlan: "صبحانه رایگان",
              locationNote: "نزدیک حافظیه",
              image:
                "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=300&q=80",
              transferNoteToNext: "ترانسفر بین‌شهری به اصفهان",
            },
            {
              id: "h-2",
              city: "اصفهان",
              nights: 2,
              name: "هتل ۳ ستاره اسپادانا",
              stars: 3,
              mealPlan: "صبحانه رایگان",
              locationNote: "نزدیک سی‌وسه‌پل",
              image:
                "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=300&q=80",
            },
          ],
          prices: {
            double: 6500000,
            single: 4800000,
            childWithBed: 4200000,
            childNoBed: 2900000,
            infant: 700000,
          },
        },
        {
          id: "pkg-2",
          title: "پکیج ۲ (استاندارد - هتل‌های ۴ ستاره)",
          subtitle: "۳ شب شیراز + ۲ شب اصفهان",
          hotels: [
            {
              id: "h-3",
              city: "شیراز",
              nights: 3,
              name: "هتل ۴ ستاره کریم‌خان",
              stars: 4,
              mealPlan: "صبحانه بوفه",
              locationNote: "مرکز شهر، بلوار زند",
              image:
                "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=300&q=80",
              transferNoteToNext: "ترانسفر بین‌شهری به اصفهان",
            },
            {
              id: "h-4",
              city: "اصفهان",
              nights: 2,
              name: "هتل ۴ ستاره عالی‌قاپو",
              stars: 4,
              mealPlan: "صبحانه بوفه",
              locationNote: "خیابان چهارباغ عباسی",
              image:
                "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=300&q=80",
            },
          ],
          prices: {
            double: 8900000,
            single: 6200000,
            childWithBed: 5800000,
            childNoBed: 3900000,
            infant: 900000,
          },
        },
        {
          id: "pkg-3",
          title: "پکیج ۳ (لوکس - هتل‌های ۵ ستاره)",
          subtitle: "۳ شب شیراز + ۲ شب اصفهان",
          hotels: [
            {
              id: "h-5",
              city: "شیراز",
              nights: 3,
              name: "هتل ۵ ستاره بزرگ شیراز",
              stars: 5,
              mealPlan: "صبحانه بوفه مجلل",
              locationNote: "دروازه قرآن",
              image:
                "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=300&q=80",
              transferNoteToNext: "ترانسفر بین‌شهری به اصفهان",
            },
            {
              id: "h-6",
              city: "اصفهان",
              nights: 2,
              name: "هتل ۵ ستاره عباسی",
              stars: 5,
              mealPlan: "صبحانه بوفه مجلل",
              locationNote: "چهارباغ، بافت تاریخی",
              image:
                "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=300&q=80",
            },
          ],
          prices: {
            double: 12600000,
            single: 8900000,
            childWithBed: 7900000,
            childNoBed: 4900000,
            infant: 1200000,
          },
        },
      ],
    },
    {
      id: "dep-2",
      label: "جمعه ۲۷ آذر - پنجشنبه ۳ دی",
      startingPrice: 5300000,
      packages: [
        {
          id: "pkg-2-1",
          title: "پکیج ۱ (اقتصادی - هتل‌های ۳ ستاره)",
          subtitle: "۳ شب شیراز + ۲ شب اصفهان",
          hotels: [
            {
              id: "h-2-1",
              city: "شیراز",
              nights: 3,
              name: "هتل ۳ ستاره سعدی",
              stars: 3,
              mealPlan: "صبحانه رایگان",
              image:
                "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=300&q=80",
              transferNoteToNext: "ترانسفر بین‌شهری به اصفهان",
            },
            {
              id: "h-2-2",
              city: "اصفهان",
              nights: 2,
              name: "هتل ۳ ستاره اسپادانا",
              stars: 3,
              mealPlan: "صبحانه رایگان",
              image:
                "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=300&q=80",
            },
          ],
          prices: {
            double: 7100000,
            single: 5300000,
            childWithBed: 4600000,
            childNoBed: 3100000,
            infant: 750000,
          },
        },
      ],
    },
    {
      id: "dep-3",
      label: "سه‌شنبه ۱ دی - دوشنبه ۷ دی",
      startingPrice: 5100000,
      packages: [
        {
          id: "pkg-3-1",
          title: "پکیج ۱ (اقتصادی - هتل‌های ۳ ستاره)",
          subtitle: "۳ شب شیراز + ۲ شب اصفهان",
          hotels: [
            {
              id: "h-3-1",
              city: "شیراز",
              nights: 3,
              name: "هتل ۳ ستاره سعدی",
              stars: 3,
              mealPlan: "صبحانه رایگان",
              image:
                "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=300&q=80",
              transferNoteToNext: "ترانسفر بین‌شهری به اصفهان",
            },
            {
              id: "h-3-2",
              city: "اصفهان",
              nights: 2,
              name: "هتل ۳ ستاره اسپادانا",
              stars: 3,
              mealPlan: "صبحانه رایگان",
              image:
                "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=300&q=80",
            },
          ],
          prices: {
            double: 6850000,
            single: 5100000,
            childWithBed: 4400000,
            childNoBed: 3000000,
            infant: 700000,
          },
        },
      ],
    },
  ] as DepartureDate[],
};

function formatToman(amount: number) {
  return amount.toLocaleString("fa-IR");
}

export default function TourDetailPage() {
  const [selectedDepartureId, setSelectedDepartureId] = useState<string>(
    TOUR_DATA.departures[0].id
  );
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(
    null
  );

  const activeDeparture =
    TOUR_DATA.departures.find((d) => d.id === selectedDepartureId) ||
    TOUR_DATA.departures[0];

  const priceColumns: { key: keyof PackagePriceTiers; label: string }[] = [
    { key: "double", label: "دو تخته" },
    { key: "single", label: "یک تخته" },
    { key: "childWithBed", label: "کودک با تخت" },
    { key: "childNoBed", label: "کودک بدون تخت" },
    { key: "infant", label: "نوزاد (زیر ۲ سال)" },
  ];

  return (
    <div dir="rtl" className="min-h-screen bg-[#f4f7f5] text-slate-800">
      {/* ================= HERO SECTION ================= */}
      <section className="mx-auto max-w-7xl px-4 pt-6 pb-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-slate-500"
        >
          <a href="/" className="hover:text-[#0e3b22]">
            <Home className="h-3.5 w-3.5" />
          </a>
          <ChevronLeft className="h-3.5 w-3.5 text-slate-400" />
          <a href="/tours" className="text-sky-600 hover:underline">
            تورها
          </a>
          <ChevronLeft className="h-3.5 w-3.5 text-slate-400" />
          <a href="/tours/inbound" className="hover:text-[#0e3b22]">
            تورهای داخلی
          </a>
          <ChevronLeft className="h-3.5 w-3.5 text-slate-400" />
          <span className="font-medium text-slate-700">
            تور ترکیبی شیراز + اصفهان
          </span>
        </nav>

        {/* Hero Grid: Title/Metadata on Right (RTL start), Gallery on Left (RTL end) */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          {/* Right Side: Tour Title & Badges */}
          <div className="space-y-4 lg:col-span-6">
            <div className="flex items-start gap-3">
              {/* Iran Flag Badge */}
              <span
                className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-lg shadow-xs"
                title="تور داخلی"
              >
                🇮🇷
              </span>
              <div>
                <h1 className="text-2xl font-extrabold leading-snug text-slate-900 sm:text-3xl">
                  {TOUR_DATA.title}
                </h1>
                <p className="mt-1 text-base font-bold text-[#0e3b22] sm:text-lg">
                  {TOUR_DATA.subtitle}
                </p>
              </div>
            </div>

            {/* Rating & Tour Code */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
              <div className="flex items-center gap-1 font-semibold text-slate-800">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span>{TOUR_DATA.rating.toLocaleString("fa-IR")}</span>
                <span className="font-normal text-slate-500">
                  ({TOUR_DATA.reviewsCount.toLocaleString("fa-IR")} نظر)
                </span>
              </div>
              <span className="text-slate-300">|</span>
              <div>
                کد تور:{" "}
                <span dir="ltr" className="font-mono font-semibold text-slate-700">
                  {TOUR_DATA.code}
                </span>
              </div>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {TOUR_DATA.highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-2xs"
                  >
                    <Icon className="h-3.5 w-3.5 text-[#0e3b22]" />
                    {item.label}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Left Side: Asymmetric 1-Large + 4-Small Gallery Grid */}
          <div className="lg:col-span-6">
            <div className="grid h-56 grid-cols-12 grid-rows-2 gap-2.5 sm:h-64">
              {/* Primary Large Photo */}
              <div className="group relative col-span-6 row-span-2 overflow-hidden rounded-2xl bg-slate-200 shadow-xs">
                <img
                  src={TOUR_DATA.gallery[0]}
                  alt={TOUR_DATA.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* 4 Smaller Thumbnails */}
              {TOUR_DATA.gallery.slice(1, 5).map((imgUrl, index) => {
                const isLast = index === 3;
                return (
                  <div
                    key={index}
                    className="group relative col-span-3 row-span-1 overflow-hidden rounded-xl bg-slate-200 shadow-xs"
                  >
                    <img
                      src={imgUrl}
                      alt={`تصویر ${index + 2}`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {isLast && (
                      <button
                        type="button"
                        className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-black/55 text-xs font-bold text-white backdrop-blur-[1px] transition hover:bg-black/65"
                      >
                        <Images className="h-4 w-4" />
                        <span>
                          +{TOUR_DATA.extraPhotosCount.toLocaleString("fa-IR")} عکس
                        </span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= MAIN GREEN BAND (SIDEBAR + PACKAGES) ================= */}
      <section className="rounded-t-[2.25rem] bg-[#0e3b22] py-10 text-white shadow-inner">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
            {/* ---------- RIGHT SIDEBAR (4 cols on desktop): Dates & Booking ---------- */}
            <aside className="space-y-4 lg:sticky lg:top-6 lg:col-span-4">
              <div className="rounded-2xl bg-white p-5 text-slate-800 shadow-lg">
                {/* Dates Header */}
                <div className="mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
                  <Calendar className="h-5 w-5 text-[#0e3b22]" />
                  <h2 className="text-base font-extrabold text-slate-900">
                    تاریخ‌های رفت و برگشت
                  </h2>
                </div>

                {/* Departure Date Options */}
                <div className="space-y-2.5">
                  {TOUR_DATA.departures.map((dep) => {
                    const isSelected = dep.id === activeDeparture.id;
                    return (
                      <button
                        key={dep.id}
                        type="button"
                        onClick={() => {
                          setSelectedDepartureId(dep.id);
                          setSelectedPackageId(null);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-right text-xs transition ${
                          isSelected
                            ? "border-orange-400 bg-orange-50/70 font-bold text-slate-900 shadow-2xs"
                            : "border-slate-200 bg-white font-medium text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              isSelected
                                ? "border-orange-500 bg-orange-500 text-white"
                                : "border-slate-300"
                            }`}
                          >
                            {isSelected && (
                              <span className="h-1.5 w-1.5 rounded-full bg-white" />
                            )}
                          </span>
                          <span>{dep.label}</span>
                        </div>

                        {dep.isCheapest && (
                          <span className="shrink-0 rounded-md bg-orange-100 px-2 py-0.5 text-[10px] font-bold text-orange-700">
                            ارزان‌ترین
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Starting Price Summary */}
                <div className="mt-6 border-t border-slate-100 pt-5 text-center">
                  <span className="text-xs text-slate-500">شروع قیمت از</span>
                  <div className="mt-1 text-2xl font-black text-slate-900">
                    {formatToman(activeDeparture.startingPrice)}{" "}
                    <span className="text-sm font-bold text-slate-600">تومان</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    قیمت برای هر نفر در اتاق دو تخته
                  </p>
                </div>

                {/* Primary & Secondary CTAs */}
                <div className="mt-5 space-y-2.5">
                  <button
                    type="button"
                    className="w-full rounded-xl bg-orange-500 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600 active:scale-[0.99]"
                  >
                    رزرو آنلاین و خرید تور
                  </button>

                  <a
                    href="tel:05138668003"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#0e3b22]" />
                    <span>مشاوره تلفنی: ۰۵۱-۳۸۶۶۸۰۰۳</span>
                  </a>
                </div>

                {/* Included Services Checklist */}
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <ul className="space-y-2 text-xs text-slate-600">
                    {TOUR_DATA.includedServices.map((srv, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{srv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>

            {/* ---------- LEFT MAIN COLUMN (8 cols on desktop): Package Cards ---------- */}
            <main className="space-y-5 lg:col-span-8">
              {/* Section Heading */}
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-end">
                <div>
                  <div className="flex items-center gap-2">
                    <Package className="h-5 w-5 text-emerald-300" />
                    <h2 className="text-lg font-extrabold text-white sm:text-xl">
                      پکیج‌های تور (شامل هتل‌های چند مقصده - شیراز و اصفهان)
                    </h2>
                  </div>
                  <p className="mt-1 text-xs text-emerald-100/80">
                    انتخاب هتل بر اساس سلیقه، بودجه و تعداد ستاره
                  </p>
                </div>
              </div>

              {/* Package Cards Stack */}
              <div className="space-y-5">
                {activeDeparture.packages.map((pkg) => {
                  const isPkgSelected = selectedPackageId === pkg.id;

                  return (
                    <article
                      key={pkg.id}
                      className={`overflow-hidden rounded-2xl bg-white text-slate-800 shadow-lg transition ${
                        isPkgSelected ? "ring-2 ring-orange-400" : ""
                      }`}
                    >
                      {/* Card Top: Package Header + Stacked Hotel List */}
                      <div className="p-5">
                        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-3.5 sm:flex-row sm:items-center">
                          <div>
                            <h3 className="text-base font-extrabold text-slate-900">
                              {pkg.title}
                            </h3>
                            <span className="text-xs text-slate-500">
                              {pkg.subtitle}
                            </span>
                          </div>

                          <span className="inline-flex w-fit items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#0e3b22]">
                            <Sparkles className="h-3.5 w-3.5" />
                            {pkg.hotels.length.toLocaleString("fa-IR")} هتل در مسیر
                          </span>
                        </div>

                        {/* Stacked List of Hotels Inside This Package */}
                        <div className="mt-4 space-y-3">
                          {pkg.hotels.map((hotel, hIdx) => (
                            <React.Fragment key={hotel.id}>
                              <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-3 sm:flex-row sm:items-center">
                                {/* Right: Thumbnail + Hotel Info */}
                                <div className="flex items-center gap-3.5">
                                  <img
                                    src={hotel.image}
                                    alt={hotel.name}
                                    className="h-16 w-20 shrink-0 rounded-lg object-cover shadow-2xs"
                                  />
                                  <div className="space-y-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                      <span className="inline-flex items-center gap-1 rounded-md bg-[#0e3b22]/10 px-2 py-0.5 text-xs font-bold text-[#0e3b22]">
                                        <MapPin className="h-3 w-3" />
                                        {hotel.city} (
                                        {hotel.nights.toLocaleString("fa-IR")} شب)
                                      </span>

                                      <h4 className="text-sm font-extrabold text-slate-900">
                                        {hotel.name}
                                      </h4>

                                      {/* Star Rating */}
                                      <div
                                        className="flex items-center gap-0.5"
                                        aria-label={`${hotel.stars} ستاره`}
                                      >
                                        {Array.from({ length: hotel.stars }).map(
                                          (_, sIdx) => (
                                            <Star
                                              key={sIdx}
                                              className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                                            />
                                          )
                                        )}
                                      </div>
                                    </div>

                                    {/* Meal Plan & Location */}
                                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                                      <span className="inline-flex items-center gap-1">
                                        <Utensils className="h-3.5 w-3.5 text-slate-400" />
                                        خدمات: {hotel.mealPlan}
                                      </span>
                                      {hotel.locationNote && (
                                        <>
                                          <span className="text-slate-300">•</span>
                                          <span>موقعیت: {hotel.locationNote}</span>
                                        </>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Inter-city Transfer Connector Between Hotels */}
                              {hotel.transferNoteToNext &&
                                hIdx < pkg.hotels.length - 1 && (
                                  <div className="flex items-center gap-2 px-4 text-xs font-medium text-[#0e3b22]">
                                    <div className="h-px flex-1 bg-dashed border-t border-dashed border-slate-300" />
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-0.5 text-[11px]">
                                      <Bus className="h-3.5 w-3.5" />
                                      {hotel.transferNoteToNext}
                                    </span>
                                    <div className="h-px flex-1 border-t border-dashed border-slate-300" />
                                  </div>
                                )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>

                      {/* Card Bottom: Multi-Tier Pricing Strip + CTA Button */}
                      <div className="flex flex-col justify-between gap-4 border-t border-slate-200/80 bg-slate-50 px-5 py-4 xl:flex-row xl:items-center">
                        {/* 5 Price Tiers Grid (scrollable on narrow screens, clean grid on desktop) */}
                        <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                          {priceColumns.map((col) => (
                            <div
                              key={col.key}
                              className="rounded-lg border border-slate-200/70 bg-white px-2.5 py-2 text-center"
                            >
                              <div className="text-[11px] font-medium text-slate-500">
                                {col.label}
                              </div>
                              <div className="mt-1 text-xs font-black text-slate-900 sm:text-sm">
                                {formatToman(pkg.prices[col.key])}{" "}
                                <span className="text-[10px] font-normal text-slate-500">
                                  تومان
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Action CTA */}
                        <button
                          type="button"
                          onClick={() => setSelectedPackageId(pkg.id)}
                          className={`shrink-0 rounded-xl px-5 py-3 text-xs font-bold text-white shadow-xs transition sm:text-sm ${
                            isPkgSelected
                              ? "bg-[#0e3b22] hover:bg-[#0b2f1b]"
                              : "bg-orange-500 hover:bg-orange-600"
                          }`}
                        >
                          {isPkgSelected ? "پکیج انتخاب شد ✓" : "انتخاب و رزرو پکیج"}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </main>
          </div>
        </div>
      </section>
    </div>
  );
}