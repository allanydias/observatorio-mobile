const URL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

export type Item = {
  id: string;
  title: string;
  description: string;
  status: string;
  technologies: string[];
  repository_url: string;
  demo_url: string;
};

function checkEnv() {
  if (!URL || !KEY) throw new Error("Configure o arquivo .env e reinicie o Expo.");
}

export async function login(email: string, password: string): Promise<string> {
  checkEnv();
  const res = await fetch(`${URL}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: { apikey: KEY!, "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error_description || data.msg || "Falha no login");
  return data.access_token as string;
}

export async function fetchItems(token: string): Promise<Item[]> {
  checkEnv();
  const cols = "id,title,short_description,description,status,technologies,repository_url,demo_url";
  const res = await fetch(`${URL}/rest/v1/projects?select=${cols}&order=created_at.desc`, {
    headers: { apikey: KEY!, Authorization: `Bearer ${token}` },
  });
  if (res.status === 401) throw new Error("SESSION_EXPIRED");
  if (!res.ok) throw new Error(`Erro ${res.status}`);
  const data = await res.json();
  return data.map((d: any) => ({
    id: d.id,
    title: d.title,
    description: d.short_description || d.description || "",
    status: d.status,
    technologies: d.technologies ?? [],
    repository_url: d.repository_url ?? "",
    demo_url: d.demo_url ?? "",
  }));
}
