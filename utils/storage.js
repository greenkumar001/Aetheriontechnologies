import AsyncStorage from "@react-native-async-storage/async-storage"

// Cache expiration time (in milliseconds)
const CACHE_EXPIRY = 24 * 60 * 60 * 1000 // 24 hours

export const storeData = async (key, value, expiry = CACHE_EXPIRY) => {
  try {
    const item = {
      value,
      expiry: Date.now() + expiry,
    }
    await AsyncStorage.setItem(key, JSON.stringify(item))
    return true
  } catch (error) {
    console.error("Error storing data:", error)
    return false
  }
}

export const getData = async (key) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key)
    if (jsonValue === null) return null

    const item = JSON.parse(jsonValue)

    // Check if the cached data has expired
    if (item.expiry && item.expiry < Date.now()) {
      await AsyncStorage.removeItem(key)
      return null
    }

    return item.value
  } catch (error) {
    console.error("Error retrieving data:", error)
    return null
  }
}

export const removeData = async (key) => {
  try {
    await AsyncStorage.removeItem(key)
    return true
  } catch (error) {
    console.error("Error removing data:", error)
    return false
  }
}

export const clearAllData = async () => {
  try {
    await AsyncStorage.clear()
    return true
  } catch (error) {
    console.error("Error clearing data:", error)
    return false
  }
}
