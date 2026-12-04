# Observatório Mobile

App em React Native + Expo para consultar os projetos do Observatório de Projetos Integradores.

## Funcionalidades
- Lista e detalhes dos projetos consumidos de uma API (Supabase REST)
- Navegação com React Navigation (tabs + stack)
- Interface com React Native Paper
- AsyncStorage: sessão do usuário e projetos favoritos

## Como rodar
```bash
npm install
cp .env.example .env   # preencha as variáveis
npx expo start
```

## Variáveis de ambiente
EXPO_PUBLIC_SUPABASE_URL=
    EXPO_PUBLIC_SUPABASE_ANON_KEY=

## Tecnologias
Expo, React Native, TypeScript, React Navigation, React Native Paper, AsyncStorage.
