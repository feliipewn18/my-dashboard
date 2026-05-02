import { UseGetPokemon } from "../hooks/use-get-pokemon";
import { PokemonCard } from "../components/pokemon-card";
import { Pagination } from "../components/pagination/pagination";

export function PokeApiPage() {
    const { error, loading, pokemon, page, setPage, next, prev } = UseGetPokemon();
    
    if (loading) return <div className="text-gray-600">Loading...</div>
    if (error) return <div className="text-red-600">An error occured...</div>

    return (
        <div className="max-h-[80vh] overflow-y-auto">

            <h1 className="flex justify-center mb-3 text-2xl font-medium">PÓKEDEX</h1>

            <div className="mb-4">
                <Pagination page={page} setPage={setPage} next={next} prev={prev}/>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
             {pokemon.map ((poke) => (
                <PokemonCard key={poke.name} poke={poke}/>
             ))}

            </div> 

        </div>
    );    
};