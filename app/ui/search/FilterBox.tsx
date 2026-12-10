import { ReactNode } from "react"

type Props = {
    title: string
    children: ReactNode
}

export default function FilterBox({title, children}: Props)
{
    return (
        <details open className="relative">
            <summary className="text-base font-bold cursor-pointer">{title}</summary>
            {children}
        </details>
    )
}