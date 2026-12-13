import { getStorageUrl } from "@/app/lib/storage";
import { Dest, Hotel, HotelGradesTypesValues, HotelPackagePivot, LOCATION, RoomServiceTypesValues } from "@/app/utils/types";
import { MapPin, Star, Utensils } from "lucide-react";
import Image from "next/image";
import { FunctionComponent } from "react";

interface HotelCardProps {
    hotel: Hotel & HotelPackagePivot
    destination: Dest
}

function RoomServiceLabel(service: keyof typeof RoomServiceTypesValues) {
    if (Object.keys(RoomServiceTypesValues).includes(service)) {
        const v = RoomServiceTypesValues[service]
        return v;
    }
    return 'نامشخص';
}

function HotelGrade({ grade }: { grade: keyof typeof HotelGradesTypesValues }) {
    if (Object.keys(HotelGradesTypesValues).includes(grade)) {
        const v = HotelGradesTypesValues[grade]
        if (typeof v === 'number') {
            return (
                <div
                    className="flex items-center gap-0.5"
                    aria-label={`${v} ستاره`}
                >
                    {Array.from({ length: v }).map(
                        (_, sIdx) => (
                            <Star
                                key={sIdx}
                                className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                            />
                        )
                    )}
                </div>
            )
        }
        return <span>{v}</span>;
    }
    return <span>{'نامشخص'}</span>;
}

const HotelCard: FunctionComponent<HotelCardProps> = ({ hotel, destination }) => {
    return (
        <div key={hotel.id} className="flex flex-col justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-3 sm:flex-row sm:items-center">
            {/* Right: Thumbnail + Hotel Info */}
            <div className="flex items-center gap-3.5">
                {hotel.cover_image && (
                    <Image alt={hotel.cover_image.alt || ''} src={getStorageUrl(hotel.cover_image.file.path)} width={80} height={64} className="h-16 w-20 shrink-0 rounded-lg object-cover shadow-2xs"/>
                )}
                <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-md bg-[#0e3b22]/10 px-2 py-0.5 text-xs font-bold text-[#0e3b22]">
                            <MapPin className="h-3 w-3" />
                            {destination.name_fa} ({destination.pivot.number_of_nights.toLocaleString("fa-IR")} شب)
                        </span>

                        <h4 className="text-sm font-extrabold text-slate-900">
                            {hotel.name_fa} ({hotel.name})
                        </h4>

                        <div>
                            <HotelGrade grade={hotel.grade} />
                        </div>
                    </div>

                    {/* Meal Plan & Location */}
                    <div className="flex flex-wrap items-center gap-3 py-2 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1">
                            <Utensils className="h-3.5 w-3.5 text-slate-400" />
                            خدمات: {RoomServiceLabel(hotel.pivot.room_service_type)}
                        </span>
                        {/* {hotel.locationNote && (
                            <>
                                <span className="text-slate-300">•</span>
                                <span>موقعیت: {hotel.locationNote}</span>
                            </>
                        )} */}
                    </div>
                </div>
            </div>
        </div>
    )
    return (
        <div key={hotel.id} className="overflow-hidden rounded-md shadow-md flex flex-col">
            <div className="w-full overflow-hidden max-w-full">
                <Image className="w-full h-auto" alt={hotel.name} src={`/images/hotel/${hotel.id}.jpeg`} height={400} width={400} />
            </div>
            <div className="grow border border-black/10 rounded-b-md bg-white py-3 px-2 flex flex-col items-center justify-between gap-2 text-sm">
                <h5 className="text-right text-base font-semibold flex gap-2 items-center justify-center max-w-32"><i className="fi fi-rs-hotel"></i> {hotel.name_fa || hotel.name}</h5>
                <div className="w-full flex items-center justify-center relative pt-2 pb-3">
                    <hr className="w-full" />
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
                    <span><RoomServiceLabel service={hotel.pivot.room_service_type} /></span>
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