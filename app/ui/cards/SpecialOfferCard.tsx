'use client';

import Image from "next/image";
import { BaloonIcon, ConfettiIcon, GiftBoxIcon, GlitterIcon } from "@/app/ui/header/icons";
import Link from "next/link";
import { useSettings } from "@/app/utils/providers/SettingsProvider";
import { HttpError, TOUR_RESULT } from "@/app/utils/types";
import { getTourData } from "@/app/utils/queries";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { getJalaliMomentOf, getTourHref } from "@/app/utils";

function TourDetails({tourId}: {tourId: string})
{
    const {data, isPending, isError, error} = useQuery<TOUR_RESULT, HttpError>({
        queryKey: [`specialoffer-${tourId}`],
        queryFn: () => getTourData(tourId),
        // staleTime: 1000 * 60 * 5, // Keep data fresh for 5 minutes
        retry: 1,
    })
    
    if (isPending || isError) {
        return (
            <>
                <hr className="border-gray-200"/>
                <div className="flex gap-2 items-center text-lg col-span-full min-w-max animate-pulse">
                    <div className="rounded-full size-8 bg-gray-200"></div>
                    <h3 className="font-bold bg-gray-200 grow h-8"></h3>
                </div>
                <div className="w-full min-w-80 grid grid-cols-2 p-2 justify-items-stretch gap-x-6 gap-y-4  text-gray-700 animate-pulse">
                    <h4 className="col-span-full text-lg font-semibold text-gray-700">
                        - اطلاعات تور
                    </h4>
                    <div className="flex gap-2 items-center">
                        <span className="w-10 h-10 bg-sky-100 text-sky-700 rounded-lg flex items-center justify-center">
                            <i className="h-4 fi fi-rs-calendar"></i>
                        </span>
                        <div className="flex flex-col gap-1">
                            <span className="text-sm font-semibold">تاریخ</span>
                            <span className="text-xs bg-gray-200 h-4"></span>
                        </div>
                    </div>
                    <div className="flex gap-2 items-center">
                        <span className="w-10 h-10 bg-gray-100 text-gray-700 rounded-lg flex items-center justify-center">
                            <i className="h-4 fi fi-rs-moon"></i>
                        </span>
                        <div className="flex flex-col gap-1">
                            <span className="text-sm font-semibold">اقامت</span>
                            <span className="text-xs bg-gray-200 h-4"></span>
                        </div>
                    </div>
                    <div className="flex gap-2 items-center">
                        <span className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-lg flex items-center justify-center">
                            <i className="h-4 fi fi-rs-dollar"></i>
                        </span>
                        <div className="flex flex-col gap-1">
                            <span className="text-sm font-semibold">قیمت</span>
                            <span className="text-xs bg-gray-200 h-4"></span>
                        </div>
                    </div>
                    <div className="flex gap-2 items-center">
                        <span className="w-10 h-10 bg-yellow-100 text-yellow-700 rounded-lg flex items-center justify-center">
                            <i className="h-4 fi fi-rs-plane-alt"></i>
                        </span>
                        <div className="flex flex-col gap-1">
                            <span className="text-sm font-semibold">ایرلاین</span>
                            <span className="text-xs bg-gray-200 h-4"></span>
                        </div>
                    </div>
                </div>
                <hr />
                <div className="flex items-center justify-center gap-3 animate-pulse">
                    <div className="px-3 duration-300 py-1 text-white bg-gray-200 rounded-full flex items-center gap-1 font-semibold" href={'#'}>
                        <span className="text-lg h-4 fi fi-rs-eye"></span>
                        مشاهده
                    </div>
                    <div className="px-3 duration-300 py-1 text-gray-200 flex items-center gap-1 font-semibold" href={'#'}>
                        <span className="text-lg h-4 fi fi-rs-phone-flip"></span>
                        رزرو کنید
                    </div>
                </div>
            </>
        );
    }

    return data && (
        <>
            <hr className="border-gray-200"/>
            <div className="flex gap-2 items-center text-lg col-span-full min-w-max">
                <div className="rounded-full size-8 flex items-center justify-center bg-gray-100">
                    <i className="h-4 fi fi-rs-plane"></i>
                </div>
                {/* <Image className="rounded-full" alt="" src={`/flags/1x1/${data.destinations.country_code}.svg`} width={30} height={30}/> */}
                <h3 className="font-bold">{data.title}</h3>
            </div>
            <div className="w-full min-w-80 grid grid-cols-2 p-2 justify-items-stretch gap-x-6 gap-y-4  text-gray-700">
                <h4 className="col-span-full text-lg font-semibold text-gray-700">
                    - اطلاعات تور
                </h4>
                <div className="flex gap-2 items-center">
                    <span className="w-10 h-10 bg-sky-100 text-sky-700 rounded-lg flex items-center justify-center">
                        <i className="h-4 fi fi-rs-calendar"></i>
                    </span>
                    <div className="flex flex-col gap-1">
                        <span className="text-sm font-semibold">تاریخ</span>
                        <span className="text-xs text-gray-500">{getJalaliMomentOf(data.earliest_start_date).format('jDD jMMMM')}</span>
                    </div>
                </div>
                <div className="flex gap-2 items-center">
                    <span className="w-10 h-10 bg-gray-100 text-gray-700 rounded-lg flex items-center justify-center">
                        <i className="h-4 fi fi-rs-moon"></i>
                    </span>
                    <div className="flex flex-col gap-1">
                        <span className="text-sm font-semibold">اقامت</span>
                        <span className="text-xs text-gray-500">{data.number_of_nights} شب</span>
                    </div>
                </div>
                <div className="flex gap-2 items-center">
                    <span className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-lg flex items-center justify-center">
                        <i className="h-4 fi fi-rs-dollar"></i>
                    </span>
                    <div className="flex flex-col gap-1">
                        <span className="text-sm font-semibold">قیمت</span>
                        <span className="text-xs text-gray-500">{data.min_adult_price_display}</span>
                    </div>
                </div>
                <div className="flex gap-2 items-center">
                    <span className="w-10 h-10 bg-yellow-100 text-yellow-700 rounded-lg flex items-center justify-center">
                        <i className="h-4 fi fi-rs-plane-alt"></i>
                    </span>
                    <div className="flex flex-col gap-1">
                        <span className="text-sm font-semibold">ایرلاین</span>
                        <span className="text-xs text-gray-500">{data.airlines.map(x => x.name_fa || x.name).join('، ')}</span>
                    </div>
                </div>
            </div>
            <hr />
            <div className="flex items-center justify-center gap-3">
                <Link className="px-3 duration-300 py-1 text-white bg-[#FE6700] rounded-full flex items-center gap-1 font-semibold" href={getTourHref(data)}>
                    <span className="text-lg h-4 fi fi-rs-eye"></span>
                    مشاهده
                </Link>
                <Link className="px-3 duration-300 py-1 text-emerald-700 flex items-center gap-1 font-semibold" href={'tel:+989150001234'}>
                    <span className="text-lg h-4 fi fi-rs-phone-flip"></span>
                    رزرو کنید
                </Link>
            </div>
        </>
    )
}

const qclient = new QueryClient()

export default function SpecialOfferCard()
{
    const {mainpage} = useSettings();
    

    return (
        <div className="py-5 px-3 w-fit rounded-2xl shadow-md bg-white border border-black/10 h-fit absolute -top-12 right-full -mr-12 flex flex-col gap-4">
            <div className="w-full flex gap-2 items-center">
                <div>
                    {/* <GlitterIcon height={40} width={40}/> */}
                    {/* <BaloonIcon height={40} width={40}/> */}
                    <GiftBoxIcon height={40} width={40}/>
                    {/* <ConfettiIcon height={40} width={40}/> */}
                </div>
                <h2 className="text-2xl text-gray-700 font-semibold">{mainpage.specialoffer.title}</h2>
            </div>
           <QueryClientProvider client={qclient}>
                <TourDetails tourId={mainpage.specialoffer.tour_id}/>
           </QueryClientProvider>
        </div>
    )
}