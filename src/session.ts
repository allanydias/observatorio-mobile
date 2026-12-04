import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "access_token";
export const loadToken = () => AsyncStorage.getItem(KEY);
export const saveToken = (t: string) => AsyncStorage.setItem(KEY, t);
export const clearToken = () => AsyncStorage.removeItem(KEY);
