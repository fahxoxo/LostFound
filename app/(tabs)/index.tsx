import { useFocusEffect } from "@react-navigation/native";
import React, { useCallback, useState } from "react";
import {
    FlatList,
    RefreshControl,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { ItemCard } from "../../components/ItemCard";
import { LostItem } from "../../types";
import { getItems } from "../../utils/storage";

export default function HomeScreen() {
  const [items, setItems] = useState<LostItem[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    try {
      const storedItems = await getItems();
      setItems(
        storedItems.sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
        ),
      );
    } catch (error) {
      console.error("Error fetching items:", error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchItems();
    }, []),
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchItems();
    setRefreshing(false);
  };

  const handleDelete = async (id: string) => {
    const updatedItems = items.filter((item) => item.id !== id);
    setItems(updatedItems);
    // Delete from AsyncStorage
    const { deleteItem } = require("../../utils/storage");
    await deleteItem(id);
  };

  const renderItem = ({ item }: { item: LostItem }) => (
    <ItemCard item={item} onDelete={() => handleDelete(item.id)} />
  );

  return (
    <SafeAreaView style={styles.container}>
      {items.length === 0 && !loading ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>ยังไม่มีรายการของหาย</Text>
          <Text style={styles.emptySubText}>
            เริ่มพิมพ์ของหายของคุณเพื่อให้คนอื่นช่วยหา
          </Text>
        </View>
      ) : (
        <FlatList
          data={items}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          contentContainerStyle={styles.listContent}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  listContent: {
    paddingVertical: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 8,
  },
  emptySubText: {
    fontSize: 14,
    color: "#999",
    textAlign: "center",
  },
});
