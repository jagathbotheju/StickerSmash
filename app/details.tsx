import { useLocalSearchParams } from "expo-router";
import { ScrollView, Text } from "react-native";

const Details = () => {
  const { name } = useLocalSearchParams();

  return (
    <>
      <ScrollView className="w-full">
        <Text className="py-4 text-center bg-slate-200 font-bold uppercase text-lg">
          {name}
        </Text>
        <Text>{name}</Text>
      </ScrollView>
    </>
  );
};

export default Details;
