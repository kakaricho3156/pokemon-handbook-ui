"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { getPokemons, getPokemonByName } from "@/lib/actions"; // ※名前検索用関数を追加


interface Pokemon {
  name: string;
  url: string;
}

export default function Home() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [offset, setOffset] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const limit = 20;
  const [isSearching, setIsSearching] = useState(false);

  // 初期表示・無限スクロール
  useEffect(() => {
    fetchPokemons();
  }, [offset]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fetchPokemons = async () => {
    try {
      const response = await getPokemons(offset, limit);
      setPokemons((prev) => {
        const names = new Set(prev.map((p) => p.name));
        const filtered = response.filter((p) => !names.has(p.name));
        return [...prev, ...filtered];
      });
    } catch (error) {
      console.error("Error fetching pokemons:", error);
    }
  };

  const handleScroll = () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 500) {
      setOffset((prev) => prev + limit);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery) return;
    try {
      const result = await getPokemonByName(searchQuery.toLowerCase());
      if (result) {
        setPokemons([result]);
        setIsSearching(true) // 検索結果だけ表示
      } else {
        setPokemons([]);
        setIsSearching(true) // 見つからなかったら空配列
      }
    } catch (error) {
      console.error("検索エラー:", error);
      setPokemons([]);
      setIsSearching(true) // 見つからなかったら空配列

    }
  };

  const handleShowAll = async () => {
  setOffset(0);
  setPokemons([]);
  setSearchQuery(""); // 検索欄リセット（任意）
  setIsSearching(false); // 検索状態リセット
  await fetchPokemons();
};

  return (

    <div className="p-4 sticky top-0 bg-white z-10">
      {/* 検索フォーム */}
      <div className="flex gap-2">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
               onKeyDown={(e) => {
        if (e.key === "Enter") {
          handleSearch();
        }
      }}
          placeholder="ポケモン名を入力（例：pikachu）"
          className="border p-2 rounded"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          検索
        </button>
        {isSearching && (
  <button
    onClick={handleShowAll}
    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
  >
    全件表示
  </button>
)}

      </div>












      <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {pokemons.map((pokemon, index) => {
          const pokemonId = pokemon.url.split("/").slice(-2, -1)[0];
          return (
            <Link href={`/${pokemonId}`} key={index}>
              <div className="flex flex-col items-center p-4 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <img
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`}
                  alt={pokemon.name}
                  className="w-40 h-40"
                />
                <p className="mt-2 text-sm font-semibold capitalize">{pokemon.name}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
