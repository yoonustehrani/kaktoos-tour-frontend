'use client';

import Image from "next/image";
import Link from "next/link";
import InterActiveCalendar from "../calendars/InterActiveCalendar";
import { useEffect, useRef, useState } from "react";
import { getJalaliMomentOf, getJMoment } from "@/app/utils";
import { getCalendarToursCount, getDateTours } from "@/app/utils/queries";
import { getStorageUrl } from "@/app/lib/storage";
import { TOUR, TOUR_PAGE_RESULT, TOUR_RESULT } from "@/app/utils/types";

export default function ToursOnCalendarSection() {
    const [tours, setTours] = useState<TOUR_PAGE_RESULT[]>([])
    const [toursCount, setToursCount] = useState<{[key:string]: string|number}|undefined>(undefined)
    const [selectedDate, setSelectedDate] = useState<string>()
    const toursListRef = useRef<HTMLDivElement>(null)
    function loadTours(date: string) {
        // let data = []
        // for (let i = 0; i < Math.floor(Math.random() * 10) + 1; i++) {
        //     data.push({...example, id: `${i}xef`})
        // }
        setSelectedDate(date)
        getDateTours(date).then(tours => {
            setTours(tours)
        }).catch(() => setTours([]))
    }

    useEffect(() => {
        if (selectedDate) {
            setTimeout(() => {
                toursListRef.current?.scrollIntoView({behavior: 'smooth', block: 'nearest'})
            }, 500);
            loadTours(selectedDate)
        }
    }, [selectedDate])

    function handleMonthInit(start_date:string, end_date:string){
        getCalendarToursCount(start_date, end_date).then(data => {
            setToursCount(data)
        }).catch(() => {
            setToursCount(undefined)
        })
    }

    return (
        <section className="w-full bg-antiFlashWhit flex flex-col items-center gap-2 py-6 px-3">
             <h3 className="text-gray-900 font-bold text-4xl">روی تقویم چی داریم؟</h3>
             <p className="md:mb-8 text-gray-500">بر اساس روزهای ماه بین تورهامون جستجو کن</p>
            <div className="w-full flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-20">
                <div className="md:w-1/2 flex justify-center md:justify-end">
                    <InterActiveCalendar data={toursCount} handleMonthInit={handleMonthInit} afterSelect={(date) => setSelectedDate(date)}/>
                </div>
                <div ref={toursListRef} className="w-full flex flex-col items-center md:items-start gap-10 justify-center md:justify-start md:w-1/2 md:py-10">
                    {selectedDate && (
                        <div>
                            <p className="text-2xl font-semibold flex gap-2 items-center justify-center">
                                <i className="fi fi-rs-calendar size-7"></i>
                                <span>
                                    تورهای{` `}{getJalaliMomentOf(selectedDate).format('jD jMMMM')}
                                </span>
                            </p>
                            {tours.length === 0 && (
                                <p className="mt-3 font-bold">هیچ توری در این تاریخ نداریم.</p>      
                            )}
                        </div>
                    )}
                    <ul className="w-fit md:w-full grid grid-cols-1 gap-10 pr-6">
                        {tours.map(t => (
                            <li key={t.id}>
                                <Link href={`/tours/${t.id}/${t.slug}`} className="border border-black/10 shadow-md flex gap-5 justify-between pl-4 items-center rounded-lg w-fit min-w-80 relative pr-20 h-20">
                                    <div className="absolute -right-10 overflow-hidden flex items-center justify-center rounded-lg size-24 shadow-sm">
                                        {t.cover_image?.file && (
                                            <Image
                                                className="w-full h-full object-cover"
                                                alt={t.cover_image.alt || ''}
                                                src={getStorageUrl(t.cover_image.file.path)}
                                                height={300}
                                                width={300}
                                            />
                                        )}
                                    </div>
                                    {t.dates[0] && (
                                        <div className="flex flex-col gap-1">
                                            <span className="text-xl font-bold">{t.title}</span>
                                            <span>از {t.dates[0].min_adult_price_display}</span>
                                        </div>
                                    )}
                                    <i className="fi fi-rs-arrow-left text-xl h-5 bg-gray-100 box-content p-2 rounded-lg"></i>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    )
}