import { FunctionComponent, PropsWithChildren } from "react";
import Link from "next/link";
import { getJalaliMomentOf } from "@/app/utils";
import { TOUR_DATE } from "@/app/utils/types"
import { Calendar } from "lucide-react";

// const date_format = 'dddd jD jMMMM';
const getFormattedDate = (date: string, format: string = 'jD jMMMM') => (
    getJalaliMomentOf(date).format(format)
)

interface DatePillProps {date: TOUR_DATE, is_current: boolean, is_cheapest: boolean, is_most_expensive: boolean}

function DatePill(
    {date, is_current = false, is_cheapest = false, is_most_expensive = false}: DatePillProps
) {
    const label = `${getFormattedDate(date.start_date, 'dddd jD jMMMM')} - ${getFormattedDate(date.end_date, 'dddd jD jMMMM')}`;
    return (
        <Link
            href={is_current ? '#' : `?date=${date.id}`}
            // onClick={() => {
            // 	setSelectedDepartureId(dep.id);
            // 	setSelectedPackageId(null);
            // }}
            className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-right text-xs transition ${is_current
                ? "border-orange-400 bg-orange-50/70 font-bold text-slate-900 shadow-2xs"
                : "border-slate-200 bg-white font-medium text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                }`}
        >
            <div className="flex items-center gap-2.5">
                <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${is_current
                        ? "border-orange-500 bg-orange-500 text-white"
                        : "border-slate-300"
                        }`}
                >
                    {is_current && (
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    )}
                </span>
                <span>{label}</span>
            </div>

            {is_cheapest || is_most_expensive && (
                <span className="shrink-0 rounded-md bg-orange-100 px-2 py-0.5 text-[10px] font-bold text-orange-700">
                    {is_cheapest ? 'ارزان‌ترین' : 'گران‌ترین'}
                </span>
            )}
        </Link>
    )
}

interface DatesNavProps {
	dates: TOUR_DATE[]
	currentDateId: number
}

const DatesNav: FunctionComponent<DatesNavProps> = ({ dates, currentDateId }) => {
	const cheapestDateId = dates.toSorted((a, b) => a.min_adult_price - b.min_adult_price)[0].id;
	const mostExpensiveDateId = dates.toSorted((a, b) => b.min_adult_price - a.min_adult_price)[0].id;
	return (
		<nav className="w-full">
			<div className="mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
				<Calendar className="h-5 w-5 text-[#0e3b22]" />
				<h2 className="text-base font-extrabold text-slate-900">
					تاریخ‌های رفت و برگشت
				</h2>
			</div>
			<ul className="space-y-2.5">
				{dates.map((date, i) => {
					return (
						<li key={date.id}>
							<DatePill date={date} is_most_expensive={date.id === mostExpensiveDateId && dates.length > 1} is_cheapest={date.id === cheapestDateId} is_current={currentDateId === date.id}/>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}

// const staticClassNames = 'rounded-md border-dashed p-3 border-2 flex flex-col-reverse lg:flex-row gap-3 items-center justify-center text-sm lg:text-base'

// function Div(props: PropsWithChildren) {
//     return <div className={`${staticClassNames} text-black border-websiteOrange`}>{props.children}</div>
// }

// interface DatePillProps {date: TOUR_DATE, is_current: boolean, is_cheapest: boolean, is_most_expensive: boolean}

// function DatePill(
//     {date, is_current = false, is_cheapest = false, is_most_expensive = false}: DatePillProps
// ) {
//     const Comp = is_current ? Div : Link;
//     return (
//         <Comp href={`?date=${date.id}`} className={`${staticClassNames} ${is_current ? '' : 'border-gray-600'} text-gray-700 hover:text-websiteOrange hover:border-websiteOrange`}>                 
//             <div className="flex gap-3 items-center justify-center lg:justify-start w-full md:w-auto">
//                 <div className="flex gap-2 items-center">
//                     <span className="hidden md:fi h-7 fi-rs-hourglass-start"></span>
//                     <div className="flex flex-col-reverse items-center md:flex-row gap-2">
//                         <span>{getFormattedDate(date.start_date, 'dddd')}</span>
//                         <span className="w-max">{getFormattedDate(date.start_date)}</span>
//                     </div>
//                     <span>-</span>
//                 </div>
//                 <div className="flex gap-2 items-center">
//                     <span className="hidden md:fi h-7 fi-rs-hourglass-end"></span>
//                     <div className="flex flex-col-reverse items-center md:flex-row gap-2">
//                         <span>{getFormattedDate(date.end_date, 'dddd')}</span>
//                         <span className="w-max">{getFormattedDate(date.end_date)}</span>
//                     </div>
//                 </div>
//             </div>
//             {is_cheapest && <span className="px-2 text-sm font-bold text-websiteGreen rounded-full">ارزان ترین</span>}
//             {is_most_expensive && <span className=" px-2 text-red-500 text-sm font-bold rounded-full">گران ترین</span>}
//         </Comp>
//     )
// }

// interface DatesNavProps {
//     dates: TOUR_DATE[]
//     currentDateId: number
// }

// const DatesNav: FunctionComponent<DatesNavProps> = ({dates, currentDateId}) => {
//     const cheapestDateId = dates.toSorted((a, b) => a.min_adult_price - b.min_adult_price)[0].id;
//     const mostExpensiveDateId = dates.toSorted((a, b) => b.min_adult_price - a.min_adult_price)[0].id;
//     return (
//         <nav className="w-full">
//             <h3 className="mb-5 font-bold text-2xl flex items-center gap-3"><i className="fi fi-rs-calendar"></i> تاریخ های رفت و برگشت</h3>
//             <ul className="flex w-full overflow-x-auto snap-x pb-4 lg:grid lg:grid-cols-1 gap-3 items-center">
//                 {dates.map((date, i) => (
//                     <li className="snap-center" key={date.id}>
//                         <DatePill date={date} is_most_expensive={date.id === mostExpensiveDateId && dates.length > 1} is_cheapest={date.id === cheapestDateId} is_current={currentDateId === date.id}/>
//                     </li>
//                 ))}
//             </ul>
//         </nav>
//     );
// }
 
export default DatesNav;