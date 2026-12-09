type PageProps = {
    searchParams: {
        date: string
    }
    params: {
        country: string
    }
}

export async function generateMetadata({ params }: PageProps) {
    const {country} = await params
    return {
        title: `تور ${country}`
    }
}