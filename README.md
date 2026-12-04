# 📱 Observatório Mobile

> Aplicativo mobile em React Native + Expo para consultar os projetos do **Observatório de Projetos Integradores**, plataforma web da Faculdade SENAC.

[![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=white)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Supabase](https://img.shields.io/badge/Backend-Supabase-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com)

---

## 📋 Sobre o projeto

O **Observatório PI** é a plataforma web criada no Projeto Integrador do ano passado, na Faculdade SENAC, para centralizar a gestão, a avaliação e a visibilidade dos projetos integradores.

Este repositório é a **versão mobile** dessa plataforma, desenvolvida como **Atividade Individual 05 — React Native + Rotas**. O app reaproveita a base de dados e as regras de acesso do projeto original e acrescenta o que foi pedido na atividade.

## 🔗 Origem do projeto

| | |
|---|---|
| **Projeto original (PI do ano passado)** | [allanydias/ObservatorioPI](https://github.com/allanydias/ObservatorioPI) — plataforma web em Next.js + Supabase |
| **Site no ar** | https://observatorio-pi-eight.vercel.app |
| **Este repositório** | App mobile em React Native + Expo, criado como repositório novo |

### O que foi acrescentado nesta atividade

O projeto web já existia (Next.js, Supabase, regras de acesso). Neste repositório foi desenvolvido apenas o que a atividade pede:

- App em React Native + Expo que consome os dados do projeto original
- Navegação entre telas com React Navigation
- Interface com React Native Paper
- Armazenamento local com AsyncStorage (sessão e favoritos)

## ✨ Funcionalidades

- 🔐 Login com e-mail e senha (Supabase Auth); a sessão fica salva no aparelho
- 📋 Lista de projetos consumida da API REST do Supabase
- 🔎 Detalhes do projeto: descrição, status, tecnologias e links do repositório e da demo
- ❤️ Favoritos salvos localmente
- 🚪 Logout

> Os projetos exibidos dependem do perfil da conta (aluno, professor, administrador ou parceiro). As regras de acesso são as mesmas do site (Row Level Security).

## 🧱 Requisitos da atividade

| Requisito | Como foi atendido |
|---|---|
| App em React Native + Expo | Projeto Expo com TypeScript |
| Consumir dados de uma API e exibir em tela | `src/api.ts` consome o Supabase REST e lista os projetos |
| Navegação entre telas/componentes | React Navigation: tabs (Início, Favoritos) + stack (Login, Detalhe) |
| Estilização com React Native Paper | Cards, chips, botões e campos de texto do Paper, com tema próprio |
| Armazenamento local com AsyncStorage | Sessão do usuário e lista de favoritos |

## 🛠 Tecnologias

| Categoria | Ferramenta |
|---|---|
| Framework | Expo + React Native |
| Linguagem | TypeScript |
| Navegação | React Navigation (native-stack e bottom-tabs) |
| UI | React Native Paper |
| Armazenamento local | AsyncStorage |
| Backend / API | Supabase (Auth + REST) |

## ⚙️ Como rodar

### Pré-requisitos

- Node.js 18+
- App **Expo Go** no celular (ou um emulador)
- URL e chave `anon` do projeto Supabase do Observatório

### Passo a passo

```bash
git clone https://github.com/allanydias/observatorio-mobile.git
cd observatorio-mobile
npm install
cp .env.example .env
```

Preencha o `.env`:

```env
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=
```

Inicie o app:

```bash
npx expo start
```

Escaneie o QR code com o Expo Go. Em ambiente remoto (como o Codespaces), use `npx expo start --tunnel`.

## 📁 Estrutura de pastas

```
├── App.tsx                  # Navegação e tema
├── src/
│   ├── api.ts               # Login e busca de projetos (Supabase REST)
│   ├── auth.tsx             # Contexto de autenticação
│   ├── session.ts           # Sessão no AsyncStorage
│   ├── storage.ts           # Favoritos no AsyncStorage
│   └── screens/
│       ├── LoginScreen.tsx
│       ├── ListScreen.tsx
│       ├── DetailScreen.tsx
│       └── FavoritesScreen.tsx
```

## 🔒 Segurança

- As variáveis ficam no `.env`, que não é enviado ao GitHub (o `.env.example` traz só os nomes).
- O app usa apenas a chave pública `anon`; o acesso aos dados é controlado pelas regras do banco.

## 🚀 Próximos passos

- Busca e filtro por turma, ano e tecnologia
- Atualização da lista com pull-to-refresh
- Tela de perfil do usuário

## 👩‍💻 Autora

**Allany Dias de Oliveira** — [@allanydias](https://github.com/allanydias)

Desenvolvimento do app mobile (esta atividade). A plataforma web de origem foi desenvolvida em grupo no PI, e o código está no [repositório original](https://github.com/allanydias/ObservatorioPI).
