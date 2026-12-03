import AsyncStorage from "@react-native-async-storage/async-storage";
import { Item } from "./api";

const KEY = "favorites";

export async function getFavorites(): Promise<Item[]> {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function toggleFavorite(item: Item): Promise<boolean> {
  const favs = await getFavorites();
  const exists = favs.some((f) => f.id === item.id);
  const next = exists ? favs.filter((f) => f.id !== item.id) : [...favs, item];
  await AsyncStorage.setItem(KEY, JSON.stringify(next));
  return !exists;
}
