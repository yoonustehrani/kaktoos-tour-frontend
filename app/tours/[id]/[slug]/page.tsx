import { getTour, getTourDetails } from "@/app/lib/api"
import BreadCrumbs, { BreadCrumbItem } from "@/app/ui/nav/BreadCrumbs"
import DatesNav from "@/app/ui/tour-page/DatesNav"
import HotelCard from "@/app/ui/tour-page/HotelCard"
import JourneyCourse from "@/app/ui/tour-page/JourneyCourse"
import PricingListContainer from "@/app/ui/tour-page/PricingListContainer"
import PricingTable from "@/app/ui/tour-page/PricingTable"
import { getJalaliMomentOf } from "@/app/utils"
import { ACTIVE_DATE, LOCATION, PRINCING_GROUPPED, TOUR_PAGE_RESULT } from "@/app/utils/types"
import { unstable_cache } from "next/cache"
import Image from "next/image"
import { Suspense } from "react"

type PageProps = {
    searchParams: {
        date: string
    }
    params: {
        id: string
        slug: string
    }
}

export async function generateMetadata({ params }: PageProps) {
    const {id} = await params
    const tour = await unstable_cache(() => getTour(id), ['tour', id], { revalidate: 60, tags: ['tour']})()
    return {
      title: tour.title,
    }
}

export default async function Page({params, searchParams}: PageProps) {
    const {id, slug} = await params
    const href = `/tours/${id}/${slug}`;
    const queryDate = (await searchParams).date
    const tour = await getTourDetails(id);
    // const tour = await unstable_cache(() => getTourDetails(id), ['tour', id], { revalidate: 1, tags: ['tour']})()
    const links: BreadCrumbItem[] = [{href: '/tours', text: 'تور ها'}, {href: href, text: tour.title}];
    const currentDate: undefined|ACTIVE_DATE = queryDate ? tour.active_dates.find(x => x.id == Number(queryDate)) : tour.active_dates[0];
    const countries = [...new Set(tour.destinations.map(x => x.country_code))]
    if (! currentDate) {
        throw new Error()
    }

    if (queryDate) {
        links.push({text: `${getJalaliMomentOf(currentDate.start_date).format('jD jMMMM jYYYY')}`})
    }

    const pricingsGroupped = Object.groupBy(currentDate.pricings, ({package_id}) => package_id);

    return (
        <>
            <main className="bg-antiFlashWhite flex flex-wrap gap-x-8 gap-y-8 py-12 pt-4 px-0 w-full">
                <section className="px-6 md:px-8">
                    <BreadCrumbs links={links}/>
                    <div className="flex items-center gap-3 px-6 w-full">
                        <div className="flex items-center">
                            {countries.map(c => (
                                <span key={c}>
                                    <Image className="rounded-full -mx-2" src={`/flags/1x1/${c.toLowerCase()}.svg`} height={60} width={60} alt="Country Flag" />
                                </span>
                            ))}
                        </div>
                        <h1 className="text-3xl font-bold">{tour.title} - {tour.number_of_nights} شب</h1>
                    </div>
                </section>
                <section className="
                    bg-websiteGreen w-full shrink-0
                    px-3
                    md:px-12 flex flex-wrap justify-center
                    gap-y-12 gap-4
                    py-12
                    rounded-[25px]
                ">
                    <aside className="overflow-hidden w-full lg:w-fit bg-antiFlashWhite border border-black/10 shadow-md rounded-md p-3 h-fit">
                        <DatesNav dates={tour.active_dates} currentDateId={currentDate.id}/>
                    </aside>
                    <div className="grow">
                        <h3 className="mb-5 font-bold text-2xl flex flex-wrap items-center gap-3 text-antiFlashWhite">
                            <span>💰</span>
                            <span>شروع قیمت این تاریخ</span>
                            <span>از {currentDate.min_adult_price_display}</span>
                        </h3>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 w-full">
                            {Object.entries(pricingsGroupped).map(([package_id, pricings], i) => {
                                const tourPackage = tour.packages.find(x => x.id === Number(package_id));
                                if (!tourPackage) return (<div key={package_id}></div>);
                                return tourPackage && (
                                    <div key={package_id} className="p-4 bg-white border border-black/10 shadow-md rounded-lg">
                                        <div className="mb-4 flex flex-col items-center gap-4">
                                            <h4 className="text-2xl font-bold flex items-center gap-2"><i className="h-7 fi fi-rs-box-circle-check"></i> پکیج {tourPackage.title || (i + 1)}</h4>
                                            <div className="flex flex-wrap gap-4 py-3">
                                                {tourPackage.hotels.map(hotel => {
                                                    const hotelDest = tour.destinations.find(x => x.pivot.location_id === hotel.location_id);
                                                    if (! hotelDest) return (<div key={hotel.id}></div>)
                                                    return (
                                                        <HotelCard key={hotel.id} hotel={hotel} destination={hotelDest}/>
                                                    )
                                                })}
                                            </div>
                                        </div>
                                        {pricings && (
                                            <PricingTable pricings={Object.groupBy(pricings, x => x.room_type)}/>
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                        {/* <div className="w-full p-3 mt-4">
                            <h3 className="mb-5 font-bold text-2xl flex flex-wrap items-center gap-3">
                                <span className="fi fi-rs-route"></span>
                                <span>برنامه سفر</span>
                            </h3>
                            <Suspense fallback={`loading ...`}>
                                <JourneyCourse destinations={tour.destinations} tourId={tour.id} dateId={currentDate.id}/>
                            </Suspense>
                        </div> */}
                    </div>
                </section>
            </main>
        </>
    )
}