// type PageProps = {
//     searchParams: {
//         date: string
//     }
//     params: {
//         country: string
//     }
// }

import { getCountries } from "@/app/lib/api"
import Image from "next/image"
import Link from "next/link"

export function generateMetadata() {
    return {
        title: 'تور های مسافرتی کشور های جهان'
    }
}

export default async function Countries()
{
    const countries = await getCountries()
    // console.log(countries);
    return (
        <>
            <h1 className="font-bold text-3xl text-center my-6">تورهای مسافرتی کاکتوس به مقصد کشور های سراسر جهان</h1>
            <section className="w-4/5 mx-auto p-5 bg-white border border-black/10 shadow-md rounded-lg grid grid-cols-4 gap-x-6 gap-y-12">
                {countries.map(country => (
                    <div key={country.code} className="bg-white border border-black/10 rounded-md shadow-md flex flex-col">
                        <div>
                            <Image className="w-full h-auto" width={200} height={150} src={`/flags/4x3/${country.code.toLowerCase()}.svg`} alt={`پرچم کشور ${country.code}`} />
                        </div>
                        <div className="p-4 grow flex flex-col">
                            <Link href={`/countries/${country.code}/tours`} className="text-2xl font-bold text-center">تور {country.name_fa}</Link>
                            <p className="text-gray-800 my-3">{country.tours_count > 0 ? `تعداد ${country.tours_count} تور به مقصد کشور ${country.name_fa} فعال است.` : `در حال حاضر هیچ تور فعالی به مقصد ${country.name_fa} نداریم.`}</p>
                            <h4 className="text-lg">🔗 مقصدهای مرتبط</h4>
                            <ul className="flex flex-col gap-3 my-3 pr-3">
                                {country.locations.map(location => (
                                    <li className="flex justify-between" key={location.id}>
                                        <Link className="text-blue-600 after:content-['↖_'] after:mr-2" href={`/tours`}>تور {location.name_fa}</Link>
                                        <span className="bg-emerald-100 text-xs grid place-content-center rounded-full px-2">{location.tours_count} تور فعال</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="flex justify-end items-end grow mt-3">
                                <Link href={`/countries/${country.code}/tours`} className="text-lg font-bold text-center text-blue-600 after:content-['↖_'] after:mr-2">همه تورهای {country.name_fa}</Link>
                            </div>
                        </div>
                    </div>
                ))}
            </section>
        </>
    )
}