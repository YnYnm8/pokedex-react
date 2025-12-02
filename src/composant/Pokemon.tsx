
type PokemonProps = {
  id: number,
  name: string,
  sprite: string
}

export default function Pokemon({ id, name, sprite }: PokemonProps) {


  return (
    <div className="pokemon-card">

      <p className="pokemon-name">{id} :{name}</p>
      <img className="pokemon-image" src={sprite} alt={name} />

    </div>

  )
}