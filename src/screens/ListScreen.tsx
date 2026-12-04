import { useEffect, useState } from "react";
import { FlatList, View } from "react-native";
import { ActivityIndicator, Card, Chip, Text } from "react-native-paper";
import { fetchItems, Item } from "../api";
import { useAuth } from "../auth";

export default function ListScreen({ navigation }: any) {
  const { token, signOut } = useAuth();
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchItems(token!)
      .then(setItems)
      .catch((e) => (e.message === "SESSION_EXPIRED" ? signOut() : setError(e.message)))
      .finally(() => setLoading(false));
  }, [token]);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} />;
  if (error) return <Text style={{ margin: 16 }}>{error}</Text>;

  return (
    <FlatList
      data={items}
      keyExtractor={(i) => i.id}
      contentContainerStyle={{ gap: 8, paddingBottom: 12 }}
      ListHeaderComponent={
        <View style={{ backgroundColor: "#0A2A5E", padding: 20, marginBottom: 4 }}>
          <Text variant="titleLarge" style={{ color: "#fff", fontWeight: "bold" }}>
            Projetos <Text style={{ color: "#22D3EE", fontWeight: "bold" }}>Integradores</Text>
          </Text>
          <Text style={{ color: "#cbd5e1" }}>{items.length} projetos disponíveis para você</Text>
        </View>
      }
      ListEmptyComponent={<Text style={{ margin: 16 }}>Nenhum projeto disponível para a sua conta.</Text>}
      renderItem={({ item }) => (
        <Card style={{ marginHorizontal: 12 }} onPress={() => navigation.navigate("Detalhe", { item })}>
          <Card.Title title={item.title} titleNumberOfLines={2} />
          <Card.Content style={{ gap: 8 }}>
            <Text numberOfLines={2}>{item.description}</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 4 }}>
              {(item.technologies ?? []).slice(0, 3).map((t) => (
                <Chip key={t} compact>{t}</Chip>
              ))}
            </View>
          </Card.Content>
        </Card>
      )}
    />
  );
}
