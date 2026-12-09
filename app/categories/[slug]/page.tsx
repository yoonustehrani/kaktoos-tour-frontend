type PageProps = {
    searchParams: {
        date: string
    }
    params: {
        slug: string
    }
}

export default async function CategoriesPage({params}: PageProps)
{
    const {slug} = await params
    return (
        <>
            <h1>Categories - {slug}</h1>
        </>
    )
}