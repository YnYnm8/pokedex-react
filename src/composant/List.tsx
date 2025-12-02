import { useEffect, useState } from "react";
import Pokemon from "./Pokemon";

type PokemonAPI = {
    id: number;
    name: string;
    sprite: string
};
type ListProps = {
  onSelectPokemon: (id: number) => void;
};


export default function List({onSelectPokemon}:ListProps) {
    const [allPokemons, setAllpokemons] = useState<PokemonAPI[]>([]);

    useEffect(() => {
        fetch(`https://pokebuildapi.fr/api/v1/pokemon/limit/50`)
            .then((response) => response.json())
            .then((pokemon: PokemonAPI[]) => {
                setAllpokemons(pokemon);
            });


    }, []);

    return (
        <div className="list">

            {allPokemons.map((pokemon) => (
                <Pokemon
                    key={pokemon.id}
                    id={pokemon.id}
                    name={pokemon.name}
                    sprite={pokemon.sprite}
                    onClick={() => onSelectPokemon(pokemon.id)}
                    
                />

            ))}
        </div>
    )
}