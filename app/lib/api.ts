import axios from "axios";
import { Category, COUNTRY, DBMedia, JOURNEY_COURSE, LOCATION, MERE_DESTINATION, TOUR, TOUR_PAGE_RESULT, TOUR_SEARCH_API_RESPONSE, WITH_TOURS_COUNT } from "../utils/types";

class HttpApi {
    public client;
    constructor() {
        this.client = axios.create({
            baseURL: `${process.env.SERVICE_API}/api`
        })
    }
}

export type TOUR_SEARCH_PARAMS = {
    countries?: string[],
    origins?: number[],
    destinations?: number[],
    nights?: number
}

export async function getTours(params: TOUR_SEARCH_PARAMS) {
    try {
        const response = await new HttpApi().client.post<TOUR_SEARCH_API_RESPONSE>('/tours/search', params, {
            params: {
                per_page: 10
            }
        })
        return response.data
    } catch (error) {
        throw error
        // if (error instanceof AxiosError) {
            
        // }
    }
}

export async function getTour(slug: string) {
    try {
        const response = await new HttpApi().client.get<TOUR>(`/tours/${slug}`)
        return response.data
    } catch (error) {
        throw error;
    }
}

export async function getCountry(code: string) {
    try {
        const response = await new HttpApi().client.get<COUNTRY>(`/countries/${code}`)
        return response.data
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
            return null;
        }
        throw error;
    }
}

export async function getLocations(name: string) {
    try {
        const response = await new HttpApi().client.get<(
            LOCATION & ({
                gallery?: DBMedia[],
                country: COUNTRY 
            })
        )>(`/locations/${name}`)
        return response.data
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
            return null;
        }
        throw error;
    }
}


export async function getTourDetails(slug: string) {
    try {
        const response = await new HttpApi().client.get<TOUR_PAGE_RESULT>(`/tours/${slug}/details`)
        return response.data
    } catch (error) {
        throw error;
    }
}

export async function getJourney(tourId: string, dateId: number) {
    try {
        const response = await new HttpApi().client.get<JOURNEY_COURSE[]>(`/tours/${tourId}/dates/${dateId}/journey`)
        return response.data
    } catch (error) {
        throw error;
    }
}

export async function getCategories(params: {[key: string]: unknown}) {
    try {
        const response = await new HttpApi().client.get<Category[]>(`/categories`, {
            params
        })
        return response.data
    } catch (error) {
        throw error;
    }
}

export async function getCountries() {
    try {
        const response = await new HttpApi().client.get<(WITH_TOURS_COUNT<COUNTRY> & {
            locations: MERE_DESTINATION[]
        })[]>('/countries', {

        })
        return response.data
    } catch (error) {
        throw error;
    }
}