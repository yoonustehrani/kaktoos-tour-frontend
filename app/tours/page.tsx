import Nav from "../ui/nav/Nav";
import BreadCrumbs from "../ui/nav/BreadCrumbs";
import { SEARCH_TOUR_ROUTE_PROPS } from "../utils/types";
// import { Suspense } from "react";
import SearchArea from "../ui/search/SearchArea";
import NewTourSearchForm from "../ui/forms/NewTourSearchForm/NewTourSearchForm";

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
                gap-y-12 pb-12 mt-14
                rounded-[25px]
            ">
                <div className="w-full flex justify-center -mt-20 md:-mt-20 px-8 pt-2 z-20">
                    <NewTourSearchForm />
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