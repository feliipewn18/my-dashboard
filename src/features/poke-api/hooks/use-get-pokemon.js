import { useEffect, useState } from "react"
import { GetPokemon } from "../services/get-pokemon"

export const UseGetPokemon = () => {
  const [pokemon, setPokemon] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [next, setNext] = useState(null)
  const [prev, setPrev] = useState(null)

  const limit = 20
  const offset = (page - 1) * limit

  useEffect(() => {
    setLoading(true)
    GetPokemon(limit, offset)
      .then((response) => {
        setPokemon(response.results)
        setNext(response.next)
        setPrev(response.previous)
      })
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false))
  }, [page, offset])

  return { pokemon, loading, error, page, setPage, next, prev }
}