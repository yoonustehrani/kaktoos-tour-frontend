<<<<<<< Updated upstream
<<<<<<< Updated upstream
import NewTourSearchForm from "@/app/ui/forms/NewTourSearchForm/NewTourSearchForm";
import BreadCrumbs from "@/app/ui/nav/BreadCrumbs";

export default async function ToursPage() {
    // const tours = await getTours();

    return (
        <main className="bg-antiFlashWhite flex flex-wrap gap-x-8 gap-y-8 py-12 px-6 md:px-8">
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
            <section className="bg-websiteGreen w-full md:px-3 flex flex-wrap justify-center gap-y-12 pb-12 mt-12">
                <div className="w-full flex justify-center -mt-6 md:-mt-14 px-8 pt-2 pb-5 z-20">
                    <NewTourSearchForm />
                </div>
                {/* <SuggestedDestinationsSection /> */}
            </section>
        </main>
    )
}
=======
=======
>>>>>>> Stashed changes
import BreadCrumbs from "@/app/ui/nav/BreadCrumbs";
import { SEARCH_TOUR_ROUTE_PROPS } from "@/app/utils/types";
// import { Suspense } from "react";
import SearchArea from "@/app/ui/search/SearchArea";
import NewTourSearchForm from "@/app/ui/forms/NewTourSearchForm/NewTourSearchForm";
import Image from "next/image";

export default async function InboundToursPage(props: SEARCH_TOUR_ROUTE_PROPS) {
    const searchParams = await props.searchParams;
    return (
        <main className="bg-antiFlashWhite flex flex-wrap gap-x-8 gap-y-8 py-12 pt-4 px-0 w-full">
            <section className="px-6 md:px-8 w-full">
                <BreadCrumbs links={[{href: '/tours', text: 'تور ها'}, {href: '/tours/inbound', text: 'تورهای داخلی'}]}/>
                <div className="px-6 mt-6">
                    <h1 className="text-4xl font-black md:text-7xl">تورهای داخلی</h1>
                    <p className="mt-5 text-lg md:text-xl leading-8 text-gray-600">
                       .به سراسر ایران با بهترین تورهای داخلی کاکتوس سفر کنید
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
                                alt="takht"
                                src={'/images/banners/takht.webp'}
                                className="w-full h-full object-cover"
                                height={400}
                                width={300}
                            />
                        </div>
                        <div className="[w-32 lg:w-52 aspect-[3/4] rounded-3xl border-[5px] border-white shadow-collage overflow-hidden transform rotate-6 translate-x-4 bg-gray-100 transition-transform duration-300 hover:scale-105 hover:z-30 z-[11]">
                            <Image
                                alt="shiraz"
                                src={'/images/banners/shiraz.webp'}
                                className="w-full h-full object-cover"
                                height={400}
                                width={300}
                            />
                        </div>
                        <div className="w-32 lg:w-52 aspect-[3/4] rounded-3xl border-[5px] border-white shadow-collage overflow-hidden transform rotate-[30deg] -translate-x-8 translate-y-12 bg-gray-100 transition-transform duration-300 hover:scale-105 hover:z-30 z-10">
                            <Image
                                alt="tehran"
                                src={'/images/banners/tehran.webp'}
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
<<<<<<< Updated upstream
}
>>>>>>> Stashed changes
=======
}
>>>>>>> Stashed changes
