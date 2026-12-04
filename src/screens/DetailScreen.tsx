import { useEffect, useState } from "react";
import { Linking, ScrollView, View } from "react-native";
import { Button, Chip, Text } from "react-native-paper";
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
      {!!item.status && <Chip style={{ alignSelf: "flex-start" }}>{item.status}</Chip>}
      <Text>{item.description}</Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
        {(item.technologies ?? []).map((t: string) => <Chip key={t}>{t}</Chip>)}
      </View>
      {!!item.repository_url && (
        <Button mode="outlined" icon="github" onPress={() => Linking.openURL(item.repository_url)}>
          Repositório
        </Button>
      )}
      {!!item.demo_url && (
        <Button mode="outlined" icon="open-in-new" onPress={() => Linking.openURL(item.demo_url)}>
          Demo
        </Button>
      )}
      <Button mode="contained" icon={fav ? "heart" : "heart-outline"}
        onPress={async () => setFav(await toggleFavorite(item))}>
        {fav ? "Remover dos favoritos" : "Favoritar"}
      </Button>
    </ScrollView>
  );
}
