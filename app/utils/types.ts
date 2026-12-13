import { AxiosError } from "axios"

export type ID = number
export type UUID = string
export type ULID = string

export type LOCATION = {
    id: ID
    name: string
    name_fa: string
    country_code: string
}

export type WITH_TOURS_COUNT<T> = T & {
    tours_count: number
}

export type ORIGIN = WITH_TOURS_COUNT<LOCATION>

export type DESTINATION = (LOCATION & {
    tours_count: number
    country: COUNTRY
})

export type MERE_DESTINATION = WITH_TOURS_COUNT<LOCATION>

export type DESTINATIONS_GROUPPED = {
    [key: string]: DESTINATION[]
}

export type COUNTRY = {
    code: string
    name: string
    name_fa: string
    gallery?: DBMedia[]
}

export type ErrorResponse = {
    errors: [{ [key: string]: string[] }],
    message: string
}

export type HttpError = AxiosError<ErrorResponse>

export type TOUR_META_NIGHT = {
    nights: number,
    tours_count: number
}

export type TOUR_SEARCH_META = {
    destinations: MERE_DESTINATION[],
    countries: (COUNTRY & { tours_count: number })[],
    price: {
        min: number,
        max: number
    },
    origins: ORIGIN[],
    number_of_nights: TOUR_META_NIGHT[]
}

export interface PAGINATED_RESULTS<DATA_TYPE> {
    current_page: number,
    data: DATA_TYPE,
    path: string,
    first_page_url: string,
    next_page_url: string,
    prev_page_url: string,
    from: number,
    to: number,
    per_page: string
}

export type TOUR = {
    id: string;
    title: string;
    slug: string;
    active: boolean;
    type: keyof typeof TourTypesValues;
    number_of_nights: number;
    created_at: string;
    updated_at: string;
    cover_image?: DBMedia
}

export interface TOUR_RESULT extends TOUR {
    earliest_start_date: string
    min_adult_price: number
    min_adult_price_max: number
    origin: LOCATION
    active_dates: {
        id: number
        tour_id: string
        start_date: string
        end_date: string
        min_adult_price: number
        min_adult_price_display: string
    }[]
    destinations: {
        name: string
        name_fa: string
        country_code: string
    }[],
    type: "I"|"O",
    airlines: AIRLINE[]
}

export type TOUR_SEARCH_API_RESPONSE = {
    meta: TOUR_SEARCH_META,
    results: PAGINATED_RESULTS<TOUR_RESULT[]>
}

export type TOURS_COUNT_OBJECT = { tours_count: number }

export type SEARCH_TOUR_ROUTE_SEARCH_PARAMS = {
    'countries[]'?: string[];
    nights?: number
    page?: string;
    'destinations[]'?: string|number[];
    'origins[]'?: string|number[];
}

export type SEARCH_TOUR_ROUTE_PROPS = {
    searchParams?: Promise<SEARCH_TOUR_ROUTE_SEARCH_PARAMS>
}


export type TOUR_DATE = {
    id: number
    tour_id: string
    start_date: string
    end_date: string
    min_adult_price: number
    min_adult_price_display: string
}

export type PricingList = {
    id: ID
    min_adult_price: number
    min_adult_price_display: string
}

export type TOUR_PACKAGE = {
    id: ID
    title: string
}

export type Hotel = {
    id: ID,
    location_id: number,
    name: string,
    name_fa: string,
    featured_image_url: null|string,
    grade: keyof typeof HotelGradesTypesValues,
    cover_image: DBMedia|null
}

export type HotelPackagePivot = {
    pivot: {
        room_service_type: keyof typeof RoomServiceTypesValues;
        number_of_nights: number;
        order: number;
        // service: string,
        // room_style: string,
        // details: null|string
    }
}

export type PRICING = {
    package_id: number
    price: number
    currency: keyof typeof CurrencyTypeValues
    room_type: number
}

export type PRICING_GROUPPED = Record<
    keyof typeof PricingRoomTypeValues,
    PRICING[]
>

export type DBFile = {
    directory: string;
    filename: string;
    thumbnail: string;
    path: string;
    thumbnail_path: string;
}

export type DBMedia = {
    id: string|number;
    alt: string|null;
    title: string|null;
    file: DBFile
}

export type AIRLINE = {
    code: string,
    name: string,
    name_fa: string|null,
    icao: string|null,
    logo: DBMedia
}

export type AIRPORT = {
    code: string,
    name: string
    name_fa: string|null
    country_code: string,
    city_name: string
    city_name_fa: string
    is_international: boolean
}

export type JOURNEY_COURSE = {
    id: ID
    order: number,
    origin_location_id: number
    origin: LOCATION,
    destination_location_id: number
    destination: LOCATION,
    transportation_type: 'A' | 'B' | 'T' | 'S',
    departure_type: string,
    departure_id: string,
    departure_time: string,
    duration: string,
    transition_time: string,
    arrival_type: string,
    arrival_id: string,
    transportation_firm_type: string,
    transportation_firm_id: string,
    item_number: string,
    baggage: number
    transportation_firm: AIRLINE // TODO
    arrival: AIRPORT // TODO
    departure: AIRPORT // TODO
}

export interface ACTIVE_DATE {
    id: number
    tour_id: string
    start_date: string
    end_date: string
    min_adult_price: number
    min_adult_price_display: string
    pricings: PRICING[]
}

export interface TOUR_PAGE_RESULT extends TOUR {
    origin: LOCATION
    active_dates: ACTIVE_DATE[],
    packages: (TOUR_PACKAGE & {
        hotels: (Hotel & HotelPackagePivot)[]
    })[],
    gallery: DBMedia[]
    destinations: Dest[]
}

export type Category = {
    id: number;
    slug: string;
    title: string;
    classification_id: number;
    image_src: string|null;
    image_url: string|null;
    icon_class: string|null;
}

export type Story = {
    id: number;
    title: string;
    image_src: string;
    cover_image_src: string;
    created_at: string;
    tour: TOUR|null
}

export type Dest = (LOCATION & {
    pivot: {
        number_of_nights: number,
        required_visa: boolean,
        visa_preparation_days: number,
        // order: number
        location_id: number
    }
})

export const TourTypesValues = {
  I: "داخلی",
  O: "خارجی",
} as const;

export const RoomServiceTypesValues = {
    'BNB': 'فقط صبحانه',
    'HFB': 'صبحانه و یک وعده دیگر',
    'FBD': 'هر سه وعده',
    'ALL': 'آل اینکلوسیو',
    'UAL': 'یوآل',
} as const

export const HotelGradesTypesValues = {
    '1S': 1,
    '2S': 2,
    '3S': 3,
    '4S': 4,
    '5S': 5,
    'MO': 'متل',
    'HA': 'هتل آپارتمان',
    'TG': 'اقامتگاه سنتی',
    'EL': 'اقامتگاه بومگردی',
    'CR': 'کشتی کروز'
} as const;

export const PricingRoomTypeValues = {
    '1B': 'یک تخته', // 'Single',
    '2B': 'دو تخته', // 'Double',
    '3': 'کودک با تخت', // 'ChildWithBed',
    '4': 'کودک بدون تخت', // 'ChildWithoutBed',
    '5': 'نوزاد', // 'Infant',
    '6': 'پنت هاوس', // 'Penthouse',
    '7': 'پرزیدنت', // 'President',
    '8': 'سه تخته', // 'Triple',
    '9': 'چهار تخته', // 'Quadruple',
} as const

export const CurrencyTypeValues = {
    'USD': 'دلار',
    'EUR': 'یورو',
    'IRT': 'تومان',
    'IRR': 'ریال'
} as const