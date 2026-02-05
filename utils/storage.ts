import AsyncStorage from "@react-native-async-storage/async-storage";
import { LostItem } from "../types";

const STORAGE_KEY = "@lost_found_items";

export const getItems = async (): Promise<LostItem[]> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error fetching items:", error);
    return [];
  }
};

export const saveItem = async (item: LostItem): Promise<void> => {
  try {
    const items = await getItems();
    items.push(item);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error("Error saving item:", error);
  }
};

export const deleteItem = async (id: string): Promise<void> => {
  try {
    const items = await getItems();
    const filtered = items.filter((item) => item.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error("Error deleting item:", error);
  }
};

export const updateItem = async (
  id: string,
  updates: Partial<LostItem>,
): Promise<void> => {
  try {
    const items = await getItems();
    const index = items.findIndex((item) => item.id === id);
    if (index !== -1) {
      items[index] = { ...items[index], ...updates };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  } catch (error) {
    console.error("Error updating item:", error);
  }
};
