import { cn } from "@/lib/utils";
import { Image } from "expo-image";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { withUniwind } from "uniwind";

interface Pokemon {
  name: string;
  image: string;
  imageBack: string;
  types: PokemonType[];
}

interface PokemonType {
  type: {
    name: string;
    url: string;
  };
}

export default function Index() {
  const StyleSafeAreaView = withUniwind(SafeAreaView);
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  const fetchPokemons = async () => {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=20",
      );
      const data = await response.json();

      const pokemonDetails = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          return {
            name: pokemon.name,
            image: details.sprites.front_default,
            imageBack: details.sprites.back_default,
            types: details.types,
          };
        }),
      );

      setPokemons(pokemonDetails);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchPokemons();
  }, []);

  return (
    <StyleSafeAreaView className="flex-1 items-center justify-center">
      <ScrollView className="w-full px-4">
        {pokemons.map((pokemon, index) => (
          <Link
            key={index}
            href={{ pathname: "/details", params: { name: pokemon.name } }}
            className="w-full mb-4"
          >
            <View
              className={cn("flex items-center shadow-lg rounded-lg p-4", {
                "bg-green-100": pokemon.types[0].type.name === "grass",
                "bg-red-100": pokemon.types[0].type.name === "fire",
                "bg-blue-100": pokemon.types[0].type.name === "water",
                "bg-yellow-100": pokemon.types[0].type.name === "bug",
              })}
            >
              <Text className="text-2xl font-bold">{pokemon.name}</Text>
              <Text className="text-lg font-bold text-gray-500">
                {pokemon.types[0].type.name}
              </Text>

              <View className="flex-row space-x-4">
                <Image
                  source={pokemon.image}
                  style={{ width: 150, height: 150 }}
                />
                <Image
                  source={pokemon.imageBack}
                  style={{ width: 150, height: 150 }}
                />
              </View>
            </View>
          </Link>
        ))}
      </ScrollView>
    </StyleSafeAreaView>
  );
}
