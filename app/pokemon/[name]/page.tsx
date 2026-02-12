
import Image from "next/image";

type Props = {
  params: { name: string };
};

export async function generateMetadata({ params }: Props) {
  return {
    title: params.name.toUpperCase()
  };
}

export default async function PokemonDetail({ params }: Props) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${params.name}`);
  const pokemon = await res.json();

  return (
    <div>
      <h1>{pokemon.name}</h1>
      <Image
        src={pokemon.sprites.front_default}
        alt={pokemon.name}
        width={200}
        height={200}
      />
      <h3>Abilities</h3>
      <ul>
        {pokemon.abilities.map((a: any) => (
          <li key={a.ability.name}>{a.ability.name}</li>
        ))}
      </ul>
    </div>
  );
}
