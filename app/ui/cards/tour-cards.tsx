import { TOUR, TOUR_RESULT } from "@/app/utils/types";
import TourCardButton from "../search/TourCardButton";
import TourDatesCloseButton from "../search/TourDatesCloseButton";
import Link from "next/link";
import { convertToJalali, farsiNumber, getTourHref } from "@/app/utils";

export function NarrowTourCard({tour}: {tour: TOUR_RESULT})
{
    return (
        <article className={`bg-white border border-black/10 overflow-hidden rounded-xl shadow-sm flex flex-col gap-4 p-2`}>
            <div className="w-full relative">
                <div className="relative h-fit">
                    <div className="overflow-hidden rounded-t-xl">
                        {tour.cover_image?.file && (
                            <img className="w-full h-auto" width={300} height={300} alt="" src={tour.cover_image.file.url}/>
                        )}
                    </div>
                    <TourCardButton>
                        <ul className="flex flex-col gap-2 overflow-y-auto h-full">
                            <li className="text-base font-bold flex items-center justify-center gap-2">
                                <p className="text-center">تاریخ های برگزاری</p>
                                <TourDatesCloseButton />
                            </li>
                            {tour.active_dates.map(date => (
                                <li key={date.id} className="text-sm">
                                    <Link href={getTourHref(tour) + `?date=${date.id}`} className="flex items-center gap-3 duration-300 bg-gray-400 hover:bg-buff px-2 py-1 rounded-md">
                                        <span className="fi fi-rs-calendar text-2xl"></span>
                                        <div className="flex flex-col items-start">
                                            <span>{convertToJalali(date.start_date)} - {convertToJalali(date.end_date)}</span>
                                            <span>{`از`} {date.min_adult_price_display}</span>
                                        </div>
                                    </Link>
                                </li> 
                            ))}
                        </ul>
                    </TourCardButton>
                </div>
                {/* <div className="absolute h-fit -bottom-3 w-full pr-2 pl-4">
                    <div className="w-full flex justify-between items-end">
                        <div className="w-12 h-12 border-4 bg-white border-white rounded-md text-xl flex items-center"></div>
                        <div className="h-8 z-50">
                            {countries.map((c) => (
                                <span key={c} className="inline-block w-auto h-7 rounded-md opacity-90 overflow-hidden -mx-2">
                                    <Image className="size-7"  width={100} height={100} alt="" src={`/flags/1x1/${c.toLowerCase()}.svg`}/>
                                </span>
                            ))}
                        </div>
                    </div>
                </div> */}
            </div>
            <div className="px-3 py-2 flex flex-col justify-between gap-4 grow">
                <Link href={getTourHref(tour)} className="font-bold text-2xl">{tour.title}</Link>
                <hr className="opacity-90"/>
                <div className="flex items-center justify-between text-gray-500">
                    <span className="flex items-center gap-2">
                        <span>{tour.airlines.map(x => x.name_fa || x.name).join('، ')}</span>
                        <i className="h-5 fi fi-rs-plane"></i>
                    </span>
                    <span className="flex items-center gap-2">
                        <span>{tour.number_of_nights > 0 ? tour.number_of_nights + ' شب' : 'یکروزه'}</span>
                        <i className={`h-5 fi ${tour.number_of_nights > 0 ? 'fi-rs-moon' : 'fi-rs-sun'}`}></i>
                    </span>
                </div>
                <hr className="opacity-90"/>
                <div className="flex justify-between items-center gap-4">
                    <p className="text-nowrap text-gray-600">شروع قیمت‌</p>
                    <p className="text-pretty text-left font-bold">{
                        farsiNumber(tour.active_dates.find(x => x.min_adult_price === tour.min_adult_price)?.min_adult_price_display || 0)    
                    }</p>
                </div>
                <div className="flex w-full justify-center">
                    <Link className="px-3 duration-300 py-3 w-full text-white bg-websiteOrange rounded-full flex justify-center items-center gap-1 font-semibold" href={getTourHref(tour)}>
                        <span className="text-lg h-4 fi fi-rs-eye"></span>
                        مشاهده تور
                    </Link>
                </div>
            </div>
        </article>
    )
}

export function HorizentalTourCard({tour}: {tour: TOUR_RESULT})
{
    return (
        <article className={`bg-white border border-black/10 overflow-hidden rounded-xl shadow-sm flex justify-between gap-4 p-2`}>
            <div className="overflow-hidden rounded-xl h-52">
                {tour.cover_image?.file && (
                    <img className="w-auto h-full rounded-xl" width={300} height={300} alt="" src={tour.cover_image.file.url}/>
                )}
            </div>
            <div className="flex justify-between grow">
                <div className="flex flex-col justify-between py-4 px-3">
                    <div>
                        <Link href={getTourHref(tour)} className="font-bold block text-3xl mb-3">{tour.title}</Link>
                        <p className="flex items-center gap-2 text-xl leading-none">
                            <span>{tour.origin.name_fa}</span>
                            <i className="fi fi-rs-arrow-left h-4 inline-block"></i>
                            <span>{tour.destinations.map(x => x.name_fa).join('، ')}</span>
                        </p>
                    </div>
                    <div className="flex gap-10">
                        <span className="flex items-center gap-2">
                            <i className={`h-5 fi ${tour.number_of_nights > 0 ? 'fi-rs-moon' : 'fi-rs-sun'}`}></i>
                            <span>{tour.number_of_nights > 0 ? tour.number_of_nights + ' شب' : 'یکروزه'}</span>
                        </span>
                        <span className="flex items-center gap-2">
                            <i className="h-5 fi fi-rs-plane"></i>
                            <span>{tour.airlines.map(x => x.name_fa || x.name).join('، ')}</span>
                        </span>
                    </div>
                </div>
                <div className="flex flex-col justify-between py-4 px-3">
                    <div className="flex flex-col gap-2 text-4xl">
                        <span>از</span>
                        <p className="font-bold text-pretty text-left">
                            {farsiNumber(tour.active_dates.find(x => x.min_adult_price === tour.min_adult_price)?.min_adult_price_display || 0)    }
                        </p>
                    </div>
                    <div className="flex w-full justify-center">
                        <Link className="px-3 text-xl duration-300 py-3 w-full text-white bg-websiteOrange rounded-full flex justify-center items-center gap-3 font-semibold" href={getTourHref(tour)}>
                            مشاهده تور
                            <span className="h-4 fi fi-rs-arrow-left"></span>
                        </Link>
                    </div>
                </div>
            </div>
        </article>
    );
}