import { useState, useEffect } from "react";
import Pokemon from "./Pokemon";


type ApiResult = {
    id: number;
    name: string;
    image: string;
    sprite: string;
    apiTypes: {
        name: string;
        image: string;
    }[];
    apiEvolutions?: {
        name: string;
        pokedexId: number;
        apiPreEvolutions?: string;
    }[];
};
type SearchProps = {
    selectedId: number | null;
};


export default function Search({ selectedId }: SearchProps) {
    const [search, setSearch] = useState("");
    const [pokemon, setPokemon] = useState<ApiResult | null>(null);

    // 🔹 検索ボタンクリック時の処理
    function showPokemon() {
        if (!search) return;

        fetch(`https://pokebuildapi.fr/api/v1/pokemon/${search}`)
            .then((res) => res.json())
            .then((data) => setPokemon(data))
            .catch(() => setPokemon(null));
    }

    // 🔹 リストでポケモンがクリックされたときの処理
    useEffect(() => {
        if (!selectedId) return;

        fetch(`https://pokebuildapi.fr/api/v1/pokemon/${selectedId}`)
            .then((response) => response.json())
            .then((result) => setPokemon(result))
            .catch(() => setPokemon(null));
    }, [selectedId]);

    return (
        <>
            <div className="search-bar">
                <input
                    type="text"
                    placeholder="ID or name"
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button onClick={showPokemon}>Search</button>
            </div>

            {pokemon && (
                <div className="">
                    <p className="search-name">{pokemon.id}: {pokemon.name}</p>
                    <img src={pokemon.image} alt={pokemon.name} />

                    <p className="search-type">Types:</p>
                    <div className="container-type">
                        {pokemon.apiTypes.map(t => (
                            <img className="type-img" key={t.name} src={t.image} />
                        ))}
                    </div>
                </div>
            )}
            {pokemon?.apiEvolutions && pokemon.apiEvolutions.length > 0 && (
                <div className="container-evo">
                    <h3>Évolutions</h3>

                    <div>
                        {pokemon.apiEvolutions.map((evo) => (
                            <Pokemon
                                key={evo.pokedexId}
                                id={evo.pokedexId}
                                name={evo.name}
                                sprite={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${evo.pokedexId}.png`}
                                onClick={() => console.log("クリックした進化:", evo.pokedexId)}
                            />
                        ))}
                    </div>
                </div>
            )}

        </>
    );
}
