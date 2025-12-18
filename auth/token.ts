import * as SecureStore from "expo-secure-store";

const KEY = "auth_token";

export const getToken = async () => {
    return SecureStore.getItemAsync(KEY)
}

export const setToken = async (item:string) => {
    SecureStore.setItemAsync(KEY, item)
}

export const removeToken = async () => {
    SecureStore.deleteItemAsync(KEY)
}

