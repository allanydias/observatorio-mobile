export type Item = { id: string; title: string; description: string };

// Troque pela URL da sua API
const API_URL = "https://jsonplaceholder.typicode.com/posts";

export async function fetchItems(): Promise<Item[]> {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error(`Erro ${res.status}`);
  const data = await res.json();
  return data.map((d: any) => ({
    id: String(d.id),
    title: d.title,
    description: d.body,
  }));
}
