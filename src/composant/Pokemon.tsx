
type PokemonProps = {
  id: number,
  name: string,
  sprite: string,
  onClick: () => void;
}

export default function Pokemon({ id, name, sprite,onClick }: PokemonProps) {


  return (
    <div className="pokemon-card" onClick={onClick}>

      <p className="pokemon-name">{id} :{name}</p>
      <img className="pokemon-image" src={sprite} alt={name} />

    </div>

  )
}

