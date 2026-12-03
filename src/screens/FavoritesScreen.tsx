import { useCallback, useState } from "react";
import { FlatList } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { Card, Text } from "react-native-paper";
import { getFavorites } from "../storage";
import { Item } from "../api";

export default function FavoritesScreen({ navigation }: any) {
  const [items, setItems] = useState<Item[]>([]);

  useFocusEffect(
    useCallback(() => {
      getFavorites().then(setItems);
    }, [])
  );

  if (!items.length) return <Text style={{ margin: 16 }}>Nenhum favorito ainda.</Text>;

  return (
    <FlatList
      data={items}
      keyExtractor={(i) => i.id}
      contentContainerStyle={{ padding: 12, gap: 8 }}
      renderItem={({ item }) => (
        <Card onPress={() => navigation.navigate("Detalhe", { item })}>
          <Card.Title title={item.title} titleNumberOfLines={2} />
        </Card>
      )}
    />
  );
}
