"use client"
import { getPokemon } from "@/lib/actions";
import {useState,useEffect} from "react";
import { usePathname } from "next/navigation";

interface Pokemon{
  name:string,
  height:number,
  weight:number,
  types:{type:{name:string}}
}



const PokemonDetail = () => {
    const [pokemon,setPokemons] = useState<Pokemon | null>(null)
    const pathname=  usePathname()
    const pokemonId = pathname.split("/")[1]
  
  
    useEffect(()=>{
      fetchPokemon()
  
    },[])
  
    
    const fetchPokemon = async()=>{
      try{
        const _pokemon = await getPokemon(pokemonId)
        setPokemons(_pokemon)
  
      }catch(error){
        console.error(error)
  
      }
    }

    if(!pokemon){
      return <p>ロード中</p>
    }
  
  return (
    <div className="max-w-md mx-auto mt-10 p-6 border border-gray-200 rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold capitalize text-center mb-4">
        {pokemon.name}
      </h1>
      <p className="text-center mb-4">No.{pokemonId.toString().padStart(4,("0"))}</p>
      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`}
        className="w-40 h-40 mx-auto mb-4"
      />
      <div className="text-center">
        <p className="mb-2">Height: {pokemon.height / 20} m</p>
        <p className="mb-2">Weight: {pokemon.weight /20} kg</p>
        <div className="mb-2">
          <span>Types:</span>
          <span className="font-semibold">
              {pokemon.types.map((type)=>type.type.name).join(",")}

          </span>
        </div>
      </div>
    </div>
  );
};

export default PokemonDetail;
