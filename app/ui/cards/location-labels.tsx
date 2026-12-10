import { COUNTRY, LOCATION } from "@/app/utils/types";
import Image from "next/image";

export function CountryLabel({country}: {country: COUNTRY})
{
    return (
        <div className='flex item-center gap-3'>
            <div className='rounded-full h-9 overflow-hidden'>
                <Image className="h-full w-auto object-contain" width={30} height={30} alt='Country Flag' src={`/flags/1x1/${country.code.toLowerCase()}.svg`} />
            </div>
            <div className="flex flex-col justify-between">
                <span className="text-sm font-bold">{country.name_fa}</span>
                <span className="text-xs">{country.name}</span>
            </div>
        </div>
    )
}

export function LocationLabel({location}: {location: LOCATION})
{
    return (
        <div className='flex item-center gap-3'>
            <div className='rounded-full h-9 overflow-hidden'>
                <Image className="h-full w-auto object-contain" width={30} height={30} alt='Country Flag' src={`/flags/1x1/${location.country_code.toLowerCase()}.svg`} />
            </div>
            <div className="flex flex-col justify-between">
                <span className="text-sm font-bold">{location.name_fa}</span>
                <span className="text-xs">{location.name}</span>
            </div>
        </div>
    )
}