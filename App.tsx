import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { ActivityIndicator, IconButton, MD3LightTheme, PaperProvider } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { AuthProvider, useAuth } from "./src/auth";
import LoginScreen from "./src/screens/LoginScreen";
import ListScreen from "./src/screens/ListScreen";
import DetailScreen from "./src/screens/DetailScreen";
import FavoritesScreen from "./src/screens/FavoritesScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const theme = { ...MD3LightTheme, colors: { ...MD3LightTheme.colors, primary: "#0A2A5E" } };

function Tabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Início" component={ListScreen}
        options={{ tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="home" color={color} size={size} /> }} />
      <Tab.Screen name="Favoritos" component={FavoritesScreen}
        options={{ tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="heart" color={color} size={size} /> }} />
    </Tab.Navigator>
  );
}

function Root() {
  const { token, loading, signOut } = useAuth();
  if (loading) return <ActivityIndicator style={{ flex: 1 }} />;
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: "#0A2A5E" }, headerTintColor: "#fff" }}>
        {token ? (
          <>
            <Stack.Screen name="Observatório" component={Tabs}
              options={{ headerRight: () => <IconButton icon="logout" iconColor="#fff" onPress={signOut} /> }} />
            <Stack.Screen name="Detalhe" component={DetailScreen} />
          </>
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <AuthProvider>
        <Root />
      </AuthProvider>
    </PaperProvider>
  );
}
