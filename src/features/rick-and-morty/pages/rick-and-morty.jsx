import { RickAndMortySkeletonPage } from "../components/skeletons-page/rick-and-morty-skeleton";
import { FilterCharacters } from "../components/filter-characters/filter-characters";
import { useGetCharacters } from "../hooks/use-get-characters"
import { CharacterItem } from "../components/character-item/character-item";
import { FetchError } from "../components/skeletons-page/fetch-error";
import { Pagination } from "../components/pagination/pagination";

export function RickAndMortyPage() {

  const {characters, search, setSearch, page, info, setPage, loading, error} = useGetCharacters();

  if(error) return (
  <FetchError message={error}/>
  );

  if(loading) return (
 <RickAndMortySkeletonPage/>
  );

  return (
    <div className="max-h-screen overflow-y-scroll [scrollbar-width:none]">
        <div className="flex gap-10 justify-between items-center mb-4">
        <FilterCharacters search={search} setSearch={setSearch} setPage={setPage}/>
        <Pagination page={page} info={info} setPage={setPage}/>
          
        </div>

        <div className="flex gap-6 flex-wrap justify-evenly">

        {characters.map((character) => (
         <CharacterItem character={character} key={character.id}/>
        ))}

        </div>
    </div>
  );
}