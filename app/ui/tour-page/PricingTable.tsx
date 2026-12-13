import { CurrencyType, PricingRoomType } from "@/app/lib/enums"
import { PRICING_GROUPPED } from "@/app/utils/types"

interface Props {
    pricings: PRICING_GROUPPED
}

// const PricingRoomTypes = PricingRoomType().cases

export default function PricingTable({
    pricings
}: Props) {
    return (
        <>
            {Object.entries(pricings).map(([roomtype, prices]) => (
                <div
                    key={roomtype}
                    className="rounded-lg border border-slate-200/70 bg-white px-2.5 py-2 text-center"
                >
                    <div className="text-[11px] font-medium text-slate-500">
                        {PricingRoomType().getValue(roomtype)}
                    </div>
                    <div className="mt-1 text-xs font-black text-slate-900 sm:text-sm">
                        {prices.map((p, pIndex) => (
                            <span key={pIndex}>{p.price.toLocaleString('fa')} {CurrencyType().getValue(p.currency)}
                            {(prices.length - 1) !== pIndex && ` +`}
                            </span>
                        ))}
                    </div>
                </div>
            ))}
        </>
    )
}