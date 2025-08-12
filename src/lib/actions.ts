import apiClient from './apiClient';
export const getPokemons= async (offset:number, limit:number)=>{
    const res = await apiClient.get(`?offset=${offset}&limit=${limit}`)
    return res.data.results;

}

export const getPokemon =async(pokemonId:string)=>{
    const res = await apiClient.get(`/${pokemonId}`)
    return res.data
}

export const getPokemonByName = async (name: string) => {
  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    if (!res.ok) throw new Error("Not Found");
    const data = await res.json();
    return {
      name: data.name,
      url: `https://pokeapi.co/api/v2/pokemon/${data.id}/`,
    };
  } catch (error) {
    return null;
  }
};