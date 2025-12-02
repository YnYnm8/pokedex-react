import { useState } from "react";

type ApiResult = {
    id: number;
    name: string;
    image: string;
    sprite: string;
    apiTypes: {
        name: string;
        image: string;
    }[];
};

export default function Search() {
    const [search, setSearch] = useState("");
    const [pokemon, setPokemon] = useState<ApiResult | null>(null);

    function ShowPokemon() {
        const apiURL = `https://pokebuildapi.fr/api/v1/pokemon/${search}`;

        fetch(apiURL)
            .then((response) => response.json())
            .then((result: ApiResult) => {
                setPokemon(result);
            })
            .catch(() => {
                setPokemon(null);
            });
    }

    return (
        <>

            <div className="search-bar">

                <input
                    type="text"
                    placeholder="put a name or ID of Pokemon"
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button onClick={ShowPokemon}>Search</button>

            </div>

            {pokemon && (
                <div>

                    <p className="search-name">{pokemon.id}: {pokemon.name}</p>

                    <img className="search-image" src={pokemon.image} alt={pokemon.name} />

                    <p className="search-type">Types:</p>

                    <div className="container-type">

                        {pokemon.apiTypes.map(t => (

                            <img className="type-img" src={t.image} />

                        ))}

                    </div>

                </div>
            )}
        </>
    );
}
