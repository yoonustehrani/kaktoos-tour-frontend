import BreadCrumbs from "@/app/ui/nav/BreadCrumbs";
import { SEARCH_TOUR_ROUTE_SEARCH_PARAMS } from "@/app/utils/types";
// import { Suspense } from "react";
import SearchArea from "@/app/ui/search/SearchArea";
import NewTourSearchForm from "@/app/ui/forms/NewTourSearchForm/NewTourSearchForm";
import Image from "next/image";
import { getLocations } from "@/app/lib/api";
import GalleryCard from "@/app/ui/cards/GalleryCard";
import { notFound } from "next/navigation";

type PageProps = {
    searchParams: Promise<SEARCH_TOUR_ROUTE_SEARCH_PARAMS>,
    params: Promise<{
        name: string
    }>
}

export const dynamic = 'force-dynamic';

export default async function LocationToursPage(props: PageProps) {
    const searchParams = await props.searchParams;
    const {name} = await props.params;

    const location = await getLocations(name);

    if (!location) {
        notFound();
    }

    searchParams["destinations[]"] = [location.id];
    

    const parentMenuItem = location.country_code === 'IR'
        ? {href: '/tours/inbound', text: 'تورهای داخلی'}
        : {href: '/tours/outbound', text: 'تورهای خارجی'};

    return (
        <main className="bg-antiFlashWhite flex flex-wrap gap-x-8 gap-y-8 py-12 pt-4 px-0 w-full">
            <section className="px-6 md:px-8 w-full">
                <BreadCrumbs links={[{href: '/tours', text: 'تور ها'}, parentMenuItem, {href: `/tours/${location.country_code}`, text: `تور ${location.country.name_fa}`}]}/>
                <div className="px-6 mt-6">
                    <div className="flex items-end gap-4">
                        <Image src={`/flags/1x1/${location.country_code.toLowerCase()}.svg`} alt={`پرچم ${location.country.name_fa}`} className="rounded-full" width={100} height={100}/>
                        <h1 className="text-4xl font-black md:text-7xl">تورهای {location.name_fa}</h1>
                    </div>
                    <p className="mt-5 text-lg md:text-xl leading-8 text-gray-600">
                       کاکتوس سیر در مقاصد برتر {location.country.name_fa} همراه شماست.
                    </p>
                </div>
            </section>
            <section className="
                bg-websiteGreen w-full shrink-0
                px-3
                md:px-12 flex flex-wrap justify-center
                gap-y-12 pb-12 mt-28
                rounded-[25px]
            ">
                <div className="w-fit flex justify-end -mt-20 md:-mt-20 z-20 relative">
                    <div className="w-fit absolute z-10 -left-10 bottom-[70%] flex flex-row-reverse justify-end">
                        {location.gallery?.map((media, i) => (
                            <GalleryCard key={media.id} media={media} index={i}/>
                        ))}
                    </div>
                    <div className="z-20">
                        <NewTourSearchForm />
                    </div>
                </div>
                <SearchArea {...searchParams}/>
            </section>
        </main>
    )
}