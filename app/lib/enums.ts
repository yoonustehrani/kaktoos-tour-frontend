import { CurrencyTypeValues, PricingRoomTypeValues } from "../utils/types"

export function PricingRoomType() {
    return {
        cases: PricingRoomTypeValues,
        getValue(key: keyof typeof PricingRoomTypeValues) {
            return PricingRoomTypeValues[key]
        }
    }
}


export function CurrencyType() {
    return {
        cases: CurrencyTypeValues,
        getValue(key: keyof typeof CurrencyTypeValues) {
            return CurrencyTypeValues[key]
        }
    }
}