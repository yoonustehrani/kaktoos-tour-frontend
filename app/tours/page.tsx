import BreadCrumbs from "../ui/nav/BreadCrumbs";
import { SEARCH_TOUR_ROUTE_PROPS } from "../utils/types";
// import { Suspense } from "react";
import SearchArea from "../ui/search/SearchArea";
import NewTourSearchForm from "../ui/forms/NewTourSearchForm/NewTourSearchForm";
import Image from "next/image";

export default async function SearchPage(props: SEARCH_TOUR_ROUTE_PROPS) {
    const searchParams = await props.searchParams;
    
    return (
        <main className="bg-antiFlashWhite flex flex-wrap gap-x-8 gap-y-8 py-12 pt-4 px-0 w-full">
            <section className="px-6 md:px-8">
                <BreadCrumbs links={[{href: '/tours', text: 'تور ها'}]}/>
                <div className="px-6">
                    <h1 className="text-4xl font-black md:text-5xl">
                        <span>{`🔍`}</span> جستجوی تور
                    </h1>
                    <p className="mt-5 text-base leading-8 text-gray-600">
                        مقصد بعدی خود را انتخاب کنید و با کاکتوس سیر
                        تجربه‌ای متفاوت از سفر داشته باشید.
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
                        <div className="w-32 lg:w-52 aspect-[3/4] rounded-3xl border-[5px] border-white shadow-collage overflow-hidden transform -rotate-12 translate-x-10 translate-y-2 bg-gray-100 transition-transform duration-300 hover:scale-105 hover:z-30 z-10 flex justify-center items-center">
                            <Image
                                alt="Airplane"
                                src={'/images/banners/airplane.webp'}
                                className="w-full h-full object-cover"
                                height={400}
                                width={300}
                            />
                        </div>
                        <div className="[w-32 lg:w-52 aspect-[3/4] rounded-3xl border-[5px] border-white shadow-collage overflow-hidden transform rotate-6 translate-x-4 bg-gray-100 transition-transform duration-300 hover:scale-105 hover:z-30 z-[11]">
                            <Image
                                alt="Train"
                                src={'/images/banners/train.webp'}
                                className="w-full h-full object-cover"
                                height={400}
                                width={300}
                            />
                        </div>
                        <div className="w-32 lg:w-52 aspect-[3/4] rounded-3xl border-[5px] border-white shadow-collage overflow-hidden transform rotate-[30deg] -translate-x-8 translate-y-12 bg-gray-100 transition-transform duration-300 hover:scale-105 hover:z-30 z-10">
                            <Image
                                alt="Cruise"
                                src={'/images/banners/cruise.webp'}
                                className="w-full h-full object-cover"
                                height={400}
                                width={300}
                            />
                        </div>
                    </div>
                    <div className="z-20">
                        <NewTourSearchForm />
                    </div>
                </div>
                <SearchArea {...searchParams}/>
            </section>
        </main>
    )
    // return (
    //     <>
    //         <main className="bg-antiFlashWhite flex flex-wrap gap-x-8 gap-y-8 py-12 px-6 md:px-8">
    //             <BreadCrumbs links={[{href: '/tours', text: 'تور ها'}]}/>
                
    //         </main>
    //     </>
    // )
}