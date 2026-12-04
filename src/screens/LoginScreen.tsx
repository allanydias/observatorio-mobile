import { useState } from "react";
import { View } from "react-native";
import { Button, HelperText, Text, TextInput } from "react-native-paper";
import { useAuth } from "../auth";

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    setError("");
    try {
      await signIn(email.trim(), password);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#0A2A5E", justifyContent: "center", padding: 24, gap: 12 }}>
      <Text variant="headlineMedium" style={{ color: "#fff", fontWeight: "bold" }}>
        Observatório de{"\n"}
        <Text variant="headlineMedium" style={{ color: "#22D3EE", fontWeight: "bold" }}>
          Projetos Integradores
        </Text>
      </Text>
      <Text style={{ color: "#cbd5e1", marginBottom: 8 }}>Entre com a sua conta da plataforma.</Text>
      <TextInput mode="outlined" label="E-mail" value={email} onChangeText={setEmail}
        autoCapitalize="none" keyboardType="email-address" />
      <TextInput mode="outlined" label="Senha" value={password} onChangeText={setPassword} secureTextEntry />
      {!!error && <HelperText type="error" visible style={{ color: "#fca5a5" }}>{error}</HelperText>}
      <Button mode="contained" onPress={submit} loading={busy} disabled={busy || !email || !password}
        buttonColor="#fff" textColor="#0A2A5E">
        Acessar Plataforma
      </Button>
    </View>
  );
}
