import {
	Plane,
	Moon,
	Star,
	Check,
	Phone,
	Bus,
	Compass,
	Package,
	Images,
	Sparkles,
} from "lucide-react";
import { unstable_cache } from "next/cache";
import { getTour, getTourDetails } from "@/app/lib/api";
import BreadCrumbs from "@/app/ui/nav/BreadCrumbs";
import { ACTIVE_DATE, PRICING_GROUPPED, TOUR, TOUR_DATE, TOUR_PAGE_RESULT, TourTypesValues } from "@/app/utils/types";
import Image from "next/image";
import { notFound } from "next/navigation";
import React from "react";
import DatesNav from "@/app/ui/tour-page/DatesNav";
import HotelCard from "@/app/ui/tour-page/HotelCard";
import PricingTable from "@/app/ui/tour-page/PricingTable";
import { getStorageUrl } from "@/app/lib/storage";

export const dynamic = 'force-dynamic';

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

type PageProps = {
	searchParams: {
		date: string
	}
	params: {
		slug: string
	}
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  try {
    const tour = await unstable_cache(
      () => getTour(slug),
      ['tour', slug],
      { revalidate: 60, tags: ['tour'] }
    )();
    return { title: tour?.title ?? 'تور' };
  } catch {
    return { title: 'تور' };
  }
}


function Header({ tour, subtitle }: { tour: TOUR_PAGE_RESULT; subtitle: string }) {
	const countries = new Set(tour.destinations.map(x => x.country_code)).values();
	return (
		<section className="px-6 md:px-8 w-full">
			<BreadCrumbs links={[
				{ href: '/tours', text: 'تور ها' },
				{ text: 'تورهای ' + TourTypesValues[tour.type] },
				{ text: tour.title }
			]} />
			<div className="px-6 lg:px-12 mt-6 grid grid-cols-1 lg:grid-cols-2 gap-3 gap-y-5">
				<div className="flex flex-col justify-center gap-y-6">
					<div className="flex items-center gap-4">
						<div className="flex pr-4">
							{Array.from(countries).map(code => (
								<Image key={code} src={`/flags/1x1/${code.toLowerCase()}.svg`} alt={`پرچم ${code}`} className="rounded-full -mr-4" width={80} height={80} />
							))}
						</div>
						<div className="flex flex-col gap-1 -mr-4">
							<h1 className="text-3xl font-bold">{tour.title} - {tour.number_of_nights} شب</h1>
							{tour.destinations.length > 0 && (<p className="text-base font-bold text-[#0e3b22] sm:text-lg">{subtitle}</p>)}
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
									className="inline-flex h-fit items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-2xs"
								>
									<Icon className="h-3.5 w-3.5 text-[#0e3b22]" />
									{item.label}
								</span>
							);
						})}
					</div>
				</div>
				{/* Left */}
				<div>
					{tour.gallery.length > 0 && (
						<div className="grid h-56 grid-cols-12 grid-rows-2 gap-2.5 sm:h-64">
							{/* Primary Large Photo */}
							<div className="group relative col-span-6 row-span-2 overflow-hidden rounded-2xl bg-slate-200 shadow-xs">
								<Image
									src={getStorageUrl(tour.gallery[0].file.path)}
									alt={tour.gallery[0].alt || ''}
									height={400}
									width={300}
									className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
								/>
							</div>

							{/* 4 Smaller Thumbnails */}
							{tour.gallery.slice(1, 5).map((media, index) => {
								const isLast = index === 3;
								return (
									<div
										key={media.id}
										className="group relative col-span-3 row-span-1 overflow-hidden rounded-xl bg-slate-200 shadow-xs"
									>
										<Image
											height={400}
											width={300}
											src={getStorageUrl(media.file.path)}
											alt={media.alt || `تصویر ${index + 2}`}
											className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
										/>
										{/* {isLast && (
											<button
												type="button"
												className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-black/55 text-xs font-bold text-white backdrop-blur-[1px] transition hover:bg-black/65"
											>
												<Images className="h-4 w-4" />
												<span>
													+{TOUR_DATA.extraPhotosCount.toLocaleString("fa-IR")} عکس
												</span>
											</button>
										)} */}
									</div>
								);
							})}
						</div>
					)}
				</div>
			</div>
		</section>
	)
}


function Sidebar({ currentDate, dates }: { currentDate: ACTIVE_DATE, dates: TOUR_DATE[] }) {
	return (
		<aside className="space-y-4 lg:sticky lg:top-6 w-full lg:max-w-sm">
			<div className="rounded-2xl bg-white p-5 text-slate-800 shadow-lg">
				<DatesNav dates={dates} currentDateId={currentDate.id} />

				{/* Starting Price Summary */}
				<div className="mt-6 border-t border-slate-100 pt-5 text-center">
					<span className="text-xs text-slate-500">شروع قیمت از</span>
					<div className="mt-1 text-2xl font-black text-slate-900">
						{currentDate.min_adult_price_display}{" "}
					</div>
					<p className="mt-0.5 text-[11px] text-slate-400">
						قیمت به ازای هر نفر - یک تخته (سینگل)
					</p>
				</div>

				{/* Primary & Secondary CTAs */}
				<div className="mt-5 space-y-2.5">
					<button
						type="button"
						className="w-full flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600 active:scale-[0.99]"
					>
						<Phone className="h-3.5 w-3.5 text-antiFlashWhite" />
						<span>تماس و رزرو تلفنی: <span dir="ltr">۰۵۱-۳۸۶۶۸۰۰۳</span></span>
					</button>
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
	)
}

export default async function TourDetailPage({ params, searchParams }: PageProps) {
	const { slug } = await params;
	const tour = await getTourDetails(slug);

	const queryDate = (await searchParams).date

	const currentDate: undefined | ACTIVE_DATE = queryDate ? tour.active_dates.find(x => x.id == Number(queryDate)) : tour.active_dates[0];

	if (!currentDate || !tour) {
		notFound();
	}

	const pricingsGroupped = Object.groupBy(currentDate.pricings, ({ package_id }) => package_id);

	const destinationsLabel = tour.destinations.map(x => `${x.pivot.number_of_nights} شب ${x.name_fa}`).join('+ ');

	return (
		<main className="bg-antiFlashWhite flex flex-wrap gap-x-8 gap-y-8 py-12 pt-4 px-0 w-full">
			<Header tour={tour} subtitle={destinationsLabel} />
			<section className="rounded-[2.25rem] bg-websiteGreen py-10 text-white shadow-inner w-full px-3 lg:px-12">
				<div className="items-start gap-7 flex flex-col lg:flex-row lg:px-6">
					<Sidebar currentDate={currentDate} dates={tour.active_dates} />
					<main className="space-y-5 grow-0 w-full lg:w-auto lg:grow">
						<div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-end">
							<div>
								<div className="flex items-center gap-2">
									<Package className="h-5 w-5 text-emerald-300" />
									<h2 className="text-lg font-extrabold text-white sm:text-xl">
										پکیج‌های تور و قیمت‌های {tour.title}
										{/* (شامل هتل‌های چند مقصده - شیراز و اصفهان) */}
									</h2>
								</div>
								<p className="mt-1 text-xs text-emerald-100/80">
									انتخاب هتل بر اساس سلیقه، بودجه و تعداد ستاره
								</p>
							</div>
						</div>
						{/* Package Cards Stack */}
						<div className="space-y-5 grid grid-cols-1 xl:grid-cols-2">
							{Object.entries(pricingsGroupped).map(([package_id, pricings], i) => {
								const tourPackage = tour.packages.find(x => x.id === Number(package_id));
								if (!tourPackage) return (<div key={package_id}></div>);
								return (
									<article
										key={package_id}
										// ${isPkgSelected ? "ring-2 ring-orange-400" : ""}
										className={`overflow-hidden rounded-2xl bg-white text-slate-800 shadow-lg transition`}
									>
										{/* Card Top: Package Header + Stacked Hotel List */}
										<div className="p-5">
											<div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-3.5 sm:flex-row sm:items-center">
												<div>
													<h3 className="text-lg font-extrabold text-slate-900">
														پکیج {tourPackage.title || (i + 1)}
													</h3>
													<span className="text-sm text-slate-500">
														{destinationsLabel}
													</span>
												</div>

												<span className="inline-flex w-fit items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#0e3b22]">
													<Sparkles className="h-3.5 w-3.5" />
													اقامت در {tourPackage.hotels.length.toLocaleString("fa-IR")} هتل
												</span>
											</div>
										</div>
										{/* Stacked List of Hotels Inside This Package */}
										<div className="grid grid-cols-1 gap-3">
											{tourPackage.hotels.map((hotel) => {
												const hotelDest = tour.destinations.find(x => x.pivot.location_id === hotel.location_id);
												if (!hotelDest) return (<div key={hotel.id}></div>)
												return (
													<HotelCard key={hotel.id} hotel={hotel} destination={hotelDest} />
												)
											})}
										</div>

										{/* Card Bottom: Multi-Tier Pricing Strip + CTA Button */}
										<div className="flex flex-col justify-between gap-4 border-t border-slate-200/80 bg-slate-50 px-5 py-4 xl:flex-row xl:items-center">
											{/* 5 Price Tiers Grid (scrollable on narrow screens, clean grid on desktop) */}
											<div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
												{pricings && (
													<PricingTable pricings={Object.groupBy(pricings, x => x.room_type) as PRICING_GROUPPED} />
												)}
											</div>

											{/* Action CTA */}
											<a
												href="tel:05138668003"
												className={`shrink-0 flex items-center gap-1 rounded-xl px-5 py-3 text-xs font-bold text-gray-800 shadow-xs transition sm:text-sm bg-green-500 hover:bg-green-600`}
											>
												{" تماس و رزرو"}
												<Phone className="h-4" />
											</a>
										</div>
									</article>
								)
							})}
						</div>
					</main>
				</div>
			</section>
		</main>
	);
}