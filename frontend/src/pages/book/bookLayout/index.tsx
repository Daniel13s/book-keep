import axios from "axios"
import { useEffect } from "react"
import { useSearchParams } from "react-router-dom"

export function BookLayout() {
    const [searchParams] = useSearchParams()
    const title = searchParams.get("id")

    useEffect(() => {
        await axios(``)
    })
    return (
        <div>
            <h1>{title}</h1>
        </div>
    )
}