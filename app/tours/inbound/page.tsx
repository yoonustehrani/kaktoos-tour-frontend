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
