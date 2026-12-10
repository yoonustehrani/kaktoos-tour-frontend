
"use client";

import { useMemo, useState } from "react";

export type Tour = {
    id: number;
    title: string;
    destination: string;
    origin: string;
    type: "domestic" | "international";
    country: string;
    airline: string;
    duration: number;
    price: number;
    image: string;
};

type Props = {
    tours: Tour[];
};

const formatPrice = (price: number) =>
    new Intl.NumberFormat("fa-IR").format(price);

export default function TourSearchClient({ tours }: Props) {
    const [category, setCategory] = useState("all");
    const [origin, setOrigin] = useState("مشهد");
    const [destination, setDestination] = useState("");
    const [sort, setSort] = useState("recommended");
    const [maxPrice, setMaxPrice] = useState(100000000);
    const [duration, setDuration] = useState<number[]>([]);
    const [countries, setCountries] = useState<string[]>([]);

    const filteredTours = useMemo(() => {
        let result = tours.filter((tour) => {
            if (category !== "all" && tour.type !== category)
                return false;

            if (destination && !tour.destination.includes(destination))
                return false;

            if (origin && !tour.origin.includes(origin))
                return false;

            if (countries.length && !countries.includes(tour.country))
                return false;

            if (duration.length && !duration.includes(tour.duration))
                return false;

            return tour.price <= maxPrice;
        });

        if (sort === "cheapest")
            result.sort((a, b) => a.price - b.price);

        if (sort === "expensive")
            result.sort((a, b) => b.price - a.price);

        return result;
    }, [
        tours,
        category,
        origin,
        destination,
        sort,
        maxPrice,
        duration,
        countries,
    ]);

    const toggleItem = <T,>(
        value: T,
        list: T[],
        setter: (value: T[]) => void
    ) => {
        setter(
            list.includes(value)
                ? list.filter((item) => item !== value)
                : [...list, value]
        );
    };

    const clearFilters = () => {
        setCategory("all");
        setDestination("");
        setCountries([]);
        setDuration([]);
        setMaxPrice(100000000);
    };

    return (
        <section className="relative z-20 w-full">

            {/* Search form */}
            <div className="flex flex-col gap-2 rounded-[26px] bg-white p-3 shadow-[0_8px_35px_rgba(20,40,30,0.08)] md:flex-row">

                <div className="flex flex-1 items-center gap-3 rounded-2xl bg-[#F2F4F6] px-4 py-3">
                    <div className="min-w-0 flex-1">
                        <label className="block text-xs text-gray-500">
                            مبدأ سفر
                        </label>
                        <input
                            value={origin}
                            onChange={(e) => setOrigin(e.target.value)}
                            placeholder="انتخاب مبدأ"
                            className="w-full bg-transparent text-sm font-bold outline-none"
                        />
                    </div>
                </div>

                <div className="flex flex-1 items-center gap-3 rounded-2xl bg-[#F2F4F6] px-4 py-3">
                    <div className="min-w-0 flex-1">
                        <label className="block text-xs text-gray-500">
                            مقصد سفر
                        </label>
                        <input
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                            placeholder="همه مقصدها"
                            className="w-full bg-transparent text-sm font-bold outline-none"
                        />
                    </div>
                </div>

                <div className="flex flex-1 items-center rounded-2xl bg-[#F2F4F6] px-4 py-3">
                    <div>
                        <label className="block text-xs text-gray-500">
                            تاریخ رفت و برگشت
                        </label>
                        <span className="text-sm font-bold">
                            انتخاب تاریخ
                        </span>
                    </div>
                </div>

                <button
                    type="button"
                    className="rounded-2xl bg-[#FF7200] px-7 py-4 font-bold text-white hover:bg-[#E65F00]"
                >
                    جستجوی تور
                </button>
            </div>

            {/* Results section */}
            <div className="-mx-6 mt-[-1px] rounded-t-[50px] bg-[#0C3929] px-5 pb-16 pt-12 lg:-mx-12 lg:px-12">

                {/* Categories */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-5">

                    <div className="flex flex-wrap gap-2">
                        {[
                            { label: "همه تورها", value: "all" },
                            { label: "تورهای داخلی", value: "domestic" },
                            { label: "تورهای خارجی", value: "international" },
                        ].map((item) => (
                            <button
                                key={item.value}
                                onClick={() => setCategory(item.value)}
                                className={`rounded-full px-6 py-3 text-sm font-bold transition ${
                                    category === item.value
                                        ? "bg-[#FF7200] text-white"
                                        : "border border-white/20 bg-white/10 text-white hover:bg-white/20"
                                }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    <span className="text-sm text-white">
                        {filteredTours.length.toLocaleString("fa-IR")} تور پیدا شد
                    </span>
                </div>

                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_290px]">

                    {/* Results */}
                    <div className="min-w-0">

                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-white">
                                نتایج جستجو
                            </h2>

                            <select
                                value={sort}
                                onChange={(e) => setSort(e.target.value)}
                                className="rounded-xl bg-[#174B37] px-3 py-2 text-xs text-white outline-none"
                            >
                                <option value="recommended">پیشنهادی</option>
                                <option value="cheapest">ارزان‌ترین</option>
                                <option value="expensive">گران‌ترین</option>
                            </select>
                        </div>

                        <div className="space-y-5">
                            {filteredTours.map((tour) => (
                                <article
                                    key={tour.id}
                                    className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm sm:flex-row"
                                >
                                    <div className="h-52 shrink-0 sm:w-[34%]">
                                        <img
                                            src={tour.image}
                                            alt={tour.destination}
                                            className="size-full object-cover"
                                        />
                                    </div>

                                    <div className="flex flex-1 flex-col justify-between p-5">
                                        <div>
                                            <div className="flex items-center justify-between gap-2">
                                                <h3 className="font-black">
                                                    {tour.title}
                                                </h3>
                                                <span className="text-xs text-gray-400">
                                                    {tour.country}
                                                </span>
                                            </div>

                                            <p className="mt-3 text-sm text-gray-500">
                                                {tour.origin} ← {tour.destination}
                                            </p>
                                        </div>

                                        <div className="mt-6 flex flex-wrap gap-5 text-xs text-gray-500">
                                            <span>{tour.duration} شب</span>
                                            <span>{tour.airline}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between border-t border-gray-100 p-5 sm:w-[190px] sm:flex-col sm:items-end sm:justify-center sm:border-r sm:border-t-0">
                                        <div>
                                            <span className="text-xs text-gray-400">
                                                شروع قیمت
                                            </span>
                                            <strong className="block text-xl font-black text-[#0C3923]">
                                                {formatPrice(tour.price)}
                                            </strong>
                                            <span className="text-xs text-gray-500">
                                                تومان
                                            </span>
                                        </div>

                                        <button className="rounded-full bg-[#FF7200] px-5 py-3 text-xs font-bold text-white hover:bg-[#E65F00]">
                                            مشاهده تور
                                        </button>
                                    </div>
                                </article>
                            ))}

                            {filteredTours.length === 0 && (
                                <div className="rounded-2xl bg-white p-12 text-center">
                                    <h3 className="font-bold">
                                        توری پیدا نشد!
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-500">
                                        فیلترهای جستجو را تغییر دهید.
                                    </p>
                                    <button
                                        onClick={clearFilters}
                                        className="mt-5 rounded-full bg-[#FF7200] px-6 py-3 text-sm font-bold text-white"
                                    >
                                        پاک کردن فیلترها
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Filters */}
                    <aside className="rounded-3xl bg-white p-5 shadow-lg lg:sticky lg:top-5">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-black">
                                فیلترهای جستجو
                            </h2>
                        </div>

                        <div className="border-b border-gray-100 py-5">
                            <h3 className="mb-4 font-bold text-sm">
                                بازه قیمتی
                            </h3>

                            <input
                                type="range"
                                min="10000000"
                                max="100000000"
                                step="1000000"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(Number(e.target.value))}
                                className="w-full accent-[#FF7200]"
                            />

                            <p className="mt-2 text-xs text-gray-500">
                                تا {formatPrice(maxPrice)} تومان
                            </p>
                        </div>

                        <div className="border-b border-gray-100 py-5">
                            <h3 className="mb-4 font-bold text-sm">
                                کشورها
                            </h3>

                            {["ایران", "ترکیه", "امارات"].map((country) => (
                                <label
                                    key={country}
                                    className="mb-3 flex cursor-pointer items-center gap-3 text-sm"
                                >
                                    <input
                                        type="checkbox"
                                        checked={countries.includes(country)}
                                        onChange={() =>
                                            toggleItem(country, countries, setCountries)
                                        }
                                        className="size-4 accent-[#0C3923]"
                                    />
                                    {country}
                                </label>
                            ))}
                        </div>

                        <div className="py-5">
                            <h3 className="mb-4 font-bold text-sm">
                                مدت اقامت
                            </h3>

                            {[3, 4, 5, 6, 7].map((nights) => (
                                <label
                                    key={nights}
                                    className="mb-3 flex cursor-pointer items-center gap-3 text-sm"
                                >
                                    <input
                                        type="checkbox"
                                        checked={duration.includes(nights)}
                                        onChange={() =>
                                            toggleItem(nights, duration, setDuration)
                                        }
                                        className="size-4 accent-[#0C3923]"
                                    />
                                    {nights} شب
                                </label>
                            ))}
                        </div>

                        <button
                            onClick={clearFilters}
                            className="w-full rounded-xl border border-gray-200 py-3 text-sm text-gray-600 hover:border-[#0C3923] hover:text-[#0C3923]"
                        >
                            پاک کردن فیلترها
                        </button>
                    </aside>
                </div>
            </div>
        </section>
    );
}
