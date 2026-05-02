import { UseGetPokemonDetails } from "../hooks/use-get-pokemon-details"

export function PokemonCard({ poke }) {
    const { details, loading } = UseGetPokemonDetails(poke.url)

    if (loading) return <div className="border border-white/10 rounded-lg p-4 text-center">Loading...</div>

   return (
    <div className="border border-white/10 rounded-lg p-4 text-center transition-all duration-300 hover:scale-100 hover:-translate-y-1 hover:text-yellow-400 cursor-pointer">

        <div className="flex gap-2 justify-center items-center">
            <p className="opacity-80">#{details.id}</p>
            <h3 className="opacity-80 capitalize font-semibold">{poke.name}</h3>
        </div>

        <img 
            src={details.sprites.front_default} 
            alt={poke.name} 
            className="w-24 h-24 mx-auto" 
        />

        <div className="text-sm text-gray-400 mt-2 space-y-1">

            <p className="font-semibold">Height: {details.height / 10} m</p>
            <p className="font-semibold">Weight: {details.weight / 10} kg</p>
            <p className="capitalize font-semibold">Types: {details.types.map(type => type.type.name).join(", ")}</p>
            
        </div>
    </div>
    )
}
