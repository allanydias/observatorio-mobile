import { useEffect, useState } from "react";
import { ScrollView } from "react-native";
import { Button, Text } from "react-native-paper";
import { getFavorites, toggleFavorite } from "../storage";

export default function DetailScreen({ route }: any) {
  const { item } = route.params;
  const [fav, setFav] = useState(false);

  useEffect(() => {
    getFavorites().then((f) => setFav(f.some((x) => x.id === item.id)));
  }, [item.id]);

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
      <Text variant="headlineSmall">{item.title}</Text>
      <Text>{item.description}</Text>
      <Button
        mode="contained"
        icon={fav ? "heart" : "heart-outline"}
        onPress={async () => setFav(await toggleFavorite(item))}
      >
        {fav ? "Remover dos favoritos" : "Favoritar"}
      </Button>
    </ScrollView>
  );
}
