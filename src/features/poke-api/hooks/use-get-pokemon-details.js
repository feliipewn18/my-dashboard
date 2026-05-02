import { useEffect, useState } from "react"

export const UseGetPokemonDetails = (url) => {
    const [details, setDetails] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        if (!url) return

        setLoading(true)

        fetch(url)
            .then((response) => response.json())
            .then((data) => setDetails(data))
            .catch((error) => setError(error.message))
            .finally(() => setLoading(false))
    }, [url])

    return { details, loading, error }
}
