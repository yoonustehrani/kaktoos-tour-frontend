import { Dest, Hotel, HotelPackagePivot, LOCATION } from "@/app/utils/types";
import Image from "next/image";
import { FunctionComponent } from "react";

interface HotelCardProps {
    hotel: (Hotel & {
        pivot: HotelPackagePivot
    })
    destination: Dest
}

function RoomServiceLabel({service}: {service: string})
{
    const services = {
        'BNB': 'فقط صبحانه',
        'HFB': 'صبحانه و یک وعده دیگر',
        'FBD': 'هر سه وعده',
        'ALL': 'آل اینکلوسیو',
        'UAL': 'یوآل',
    }
    if (Object.keys(services).includes(service)) {
        const v = services[service]
        return v;
    }
    return 'نامشخص';
}

function HotelGrade({grade}: {grade: string})
{
    const grades = {
        '1S': 1,
        '2S': 2,
        '3S': 3,
        '4S': 4,
        '5S': 5,
        'MO': 'متل',
        'HA': 'هتل آپارتمان',
        'TG': 'اقامتگاه سنتی',
        'EL':'اقامتگاه بومگردی',
        'CR': 'کشتی کروز'
    };

    if (Object.keys(grades).includes(grade)) {
        const v = grades[grade]
        if (typeof v === 'number') {
            return (
                <>
                    {Array.from({length: v}).map((x, i) => (
                        <i key={i} className="h-3 fi fi-rs-star text-yellow-400"></i>
                    ))}
                    {Array.from({length: 5 - v}).map((x, i) => (
                        <i key={i} className="h-3 fi fi-rs-star text-gray-200"></i>
                    ))}
                </>
            )
        }
        return v;
    }
    return 'نامشخص';
}
 
const HotelCard: FunctionComponent<HotelCardProps> = ({hotel, destination}) => {
    return (
        <div key={hotel.id} className="overflow-hidden rounded-md shadow-md flex flex-col">
            <div className="w-full overflow-hidden max-w-full">
                <Image className="w-full h-auto" alt={hotel.name} src={`/images/hotel/${hotel.id}.jpeg`} height={400} width={400} />
            </div>
            <div className="grow border border-black/10 rounded-b-md bg-white py-3 px-2 flex flex-col items-center justify-between gap-2 text-sm">
                <h5 className="text-right text-base font-semibold flex gap-2 items-center justify-center max-w-32"><i className="fi fi-rs-hotel"></i> {hotel.name_fa || hotel.name}</h5>
                <div className="w-full flex items-center justify-center relative pt-2 pb-3">
                    <hr className="w-full"/>
                    <span className="absolute text-xs flex flex-row-reverse justify-center gap-1 bg-websiteGreen text-antiFlashWhite rounded-full py-1 px-2 w-fit">
                        <HotelGrade grade={hotel.grade} />
                    </span>
                </div>
                <span className="flex gap-2 text-gray-500">
                    <i className="fi fi-rs-bed"></i>
                    <span>{destination.pivot.number_of_nights} {`شب اقامت`}</span>
                </span>
                <hr />
                <span className="flex gap-2 text-gray-500">
                    <i className="fi fi-rs-room-service"></i>
                    <span><RoomServiceLabel service={hotel.pivot.room_service_type}/></span>
                </span>
                <hr />
                <span className="flex gap-2 text-gray-500">
                    <i className="fi fi-rs-marker"></i>
                    <span>{destination.name_fa} - {destination.name}</span>
                </span>
            </div>
            {/*  */}
        </div>
    );
}
 
export default HotelCard;