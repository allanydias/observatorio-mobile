import { useEffect, useState } from "react";
import { FlatList } from "react-native";
import { ActivityIndicator, Card, Text } from "react-native-paper";
import { fetchItems, Item } from "../api";

export default function ListScreen({ navigation }: any) {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchItems()
      .then(setItems)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} />;
  if (error) return <Text style={{ margin: 16 }}>{error}</Text>;

  return (
    <FlatList
      data={items}
      keyExtractor={(i) => i.id}
      contentContainerStyle={{ padding: 12, gap: 8 }}
      renderItem={({ item }) => (
        <Card onPress={() => navigation.navigate("Detalhe", { item })}>
          <Card.Title title={item.title} titleNumberOfLines={2} />
          <Card.Content>
            <Text numberOfLines={2}>{item.description}</Text>
          </Card.Content>
        </Card>
      )}
    />
  );
}
