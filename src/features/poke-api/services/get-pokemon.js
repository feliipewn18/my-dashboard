export const GetPokemon = async (limit = 20, offset = 0) => {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
  );

  if (!response.ok) throw new Error("Failed getting pokemon...");
  
  return response.json();
};