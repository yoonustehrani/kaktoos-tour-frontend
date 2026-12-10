import axios from "axios";
import { COUNTRY, DESTINATION, DESTINATIONS_GROUPPED, JOURNEY_COURSE, ORIGIN, Story, TOUR_RESULT } from "./types";

const http = axios.create({
    baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api`
})

export const getOrigins = async (term?: string):Promise<ORIGIN[]> => (
    http.get('/locations/origin/search', {
        params: {
            term: term == '' ? undefined : term
        }
    }).then(r => r.data)
)

export const getDestinations = async (term?: string):Promise<DESTINATIONS_GROUPPED> => (
    http.get('/locations/destination/search', {
        params: {
            term: term == '' ? undefined : term
        }
    }).then(r => r.data)
)

export const getCalendarToursCount = async (start_date:string, end_date:string):Promise<{[key:string]: number|string}> => (
    http.get('/calendar/tours-count', {
        params: {
            start_date,
            end_date
        }
    }).then(r => r.data)
)

export const getDateTours = async(date:string) => (
    http.get(`/calendar/${date}/tours`).then(r => r.data)
)

export async function getStories(params?: {[key: string]: unknown}) {
    try {
        const response = await http.get<Story[]>(`/stories`, {
            params
        })
        return response.data
    } catch (error) {
        throw error;
    }
}

export async function getTourData(tourId: string) {
    try {
        const response = await http.get<TOUR_RESULT>(`/tours/${tourId}/data`, {
            
        })
        return response.data
    } catch (error) {
        throw error;
    }
}