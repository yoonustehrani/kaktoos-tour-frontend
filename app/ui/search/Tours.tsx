'use client';

import { TOUR_RESULT } from "@/app/utils/types"
import Image from "next/image"
import Link from "next/link"
import TourCardButton from "./TourCardButton";
import { convertToJalali, farsiNumber, getJMoment, getTourHref } from "@/app/utils";
import TourDatesCloseButton from "./TourDatesCloseButton";
import { HorizentalTourCard, NarrowTourCard } from "../cards/tour-cards";
import { ReactNode, useState } from "react";

type Props = {
    tours: TOUR_RESULT[]
}

function GridPill({active, children, handleClick}: {active: boolean; children: ReactNode; handleClick: () => void})
{
    return (
        <button type="button" disabled={active} onClick={handleClick}
            className={`p-2 text-lg leading-none rounded-xl duration-300 ${active ? 'bg-websiteGreen text-antiFlashWhite' : 'text-websiteGreen'}`}>
            {children}
        </button>
    )
}

export default function Tours({tours}: Props)
{
    const [gridMode, setGridMode] = useState<"H"|"V">("V")
    return (
        <section className="rounded-lg px-4 w-full md:grow">
            {tours.length > 0 && (
                <div className="flex justify-between w-full mb-4 py-2">
                    <div className="flex items-center gap-3">
                        <span className="relative flex size-4">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex size-4 rounded-full bg-emerald-500"></span>
                        </span>
                        <p className="text-antiFlashWhite font-bold">{farsiNumber(tours.length)} تور پیدا شد</p>
                    </div>
                    <div className="items-center gap-3 hidden md:flex">
                        <div className="bg-antiFlashWhite rounded-2xl flex gap-1 p-1">
                            <GridPill active={gridMode === 'V'} handleClick={() => {
                                setGridMode('V')
                            }}>
                                <i className="fi fi-rs-apps"></i>
                            </GridPill>
                            <GridPill active={gridMode === 'H'} handleClick={() => {
                                setGridMode('H')
                            }}>
                                <i className="fi fi-rs-table-list"></i>
                            </GridPill>
                        </div>
                    </div>
                </div>
            )}
            <div className={`w-full grid gap-4 ${gridMode === 'V' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-4' : 'grid-cols-1'}`}>
                {tours.length < 1 && (
                    <div className="flex items-center gap-3">
                        <span className="relative flex size-4">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75"></span>
                            <span className="relative inline-flex size-4 rounded-full bg-amber-500"></span>
                        </span>
                        <p className="text-3xl text-antiFlashWhite font-bold">هیچ توری پیدا نشد.</p>
                    </div>
                )}
                {tours.map(tour => {
                    // let countries = [...new Set(tour.destinations.map(x => x.country_code))]
                    return gridMode === 'V' ? (
                        <NarrowTourCard tour={tour} key={tour.id}/>
                    ) : (
                        <HorizentalTourCard tour={tour} key={tour.id}/>
                    )
                })}
            </div>
        </section>
    )
}