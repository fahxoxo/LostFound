import { useFocusEffect } from "@react-navigation/native";
import React, { useCallback, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    SafeAreaView,
    StyleSheet,
    View,
} from "react-native";
import { MapViewComponent } from "../../components/MapView";
import { LocationCoords, LostItem } from "../../types";
import { getCurrentLocation } from "../../utils/location";
import { getItems } from "../../utils/storage";

export default function MapScreen() {
  const [items, setItems] = useState<LostItem[]>([]);
  const [currentLocation, setCurrentLocation] = useState<LocationCoords | null>(
    null,
  );
  const [selectedItem, setSelectedItem] = useState<LostItem | null>(null);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      const initData = async () => {
        try {
          // Get current location
          const location = await getCurrentLocation();
          if (location) {
            setCurrentLocation(location);
          } else {
            // Fallback to Bangkok
            setCurrentLocation({ latitude: 13.7563, longitude: 100.5018 });
          }

          // Get items from storage
          const storedItems = await getItems();
          setItems(storedItems);
        } catch (error) {
          Alert.alert("ข้อผิดพลาด", "ไม่สามารถโหลดข้อมูลได้");
        } finally {
          setLoading(false);
        }
      };

      initData();
    }, []),
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <MapViewComponent
        items={items}
        currentLocation={currentLocation || undefined}
        selectedItem={selectedItem || undefined}
        onSelectItem={setSelectedItem}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
