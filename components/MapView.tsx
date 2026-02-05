import React from "react";
import {
    Linking,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { LocationCoords, LostItem } from "../types";

interface MapViewComponentProps {
  items: LostItem[];
  currentLocation?: LocationCoords;
  selectedItem?: LostItem;
  onSelectItem?: (item: LostItem) => void;
}

export const MapViewComponent = ({
  items,
  currentLocation,
  selectedItem,
  onSelectItem,
}: MapViewComponentProps) => {
  const [region, setRegion] = React.useState({
    latitude: currentLocation?.latitude || 13.7563,
    longitude: currentLocation?.longitude || 100.5018,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  React.useEffect(() => {
    if (currentLocation) {
      setRegion({
        latitude: currentLocation.latitude,
        longitude: currentLocation.longitude,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      });
    }
  }, [currentLocation]);

  const handleMarkerPress = (item: LostItem) => {
    onSelectItem?.(item);
    setRegion({
      latitude: item.latitude,
      longitude: item.longitude,
      latitudeDelta: 0.05,
      longitudeDelta: 0.05,
    });
  };

  const handleDirections = (latitude: number, longitude: number) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
    Linking.openURL(url).catch(() => {
      console.error("An error occurred");
    });
  };

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        region={region}
        onRegionChange={setRegion}
      >
        {currentLocation && (
          <Marker
            coordinate={{
              latitude: currentLocation.latitude,
              longitude: currentLocation.longitude,
            }}
            title="ตำแหน่งของฉัน"
            pinColor="#4285F4"
          />
        )}

        {items.map((item) => (
          <Marker
            key={item.id}
            coordinate={{
              latitude: item.latitude,
              longitude: item.longitude,
            }}
            title={item.title}
            description={item.description}
            onPress={() => handleMarkerPress(item)}
            pinColor={item.status === "lost" ? "#FF6B6B" : "#51CF66"}
          />
        ))}
      </MapView>

      {selectedItem && (
        <View style={styles.infoBox}>
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>{selectedItem.title}</Text>
            <Text style={styles.infoDescription} numberOfLines={2}>
              {selectedItem.description}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.directionsBtn}
            onPress={() =>
              handleDirections(selectedItem.latitude, selectedItem.longitude)
            }
          >
            <Text style={styles.directionsBtnText}>🗺️</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  infoBox: {
    position: "absolute",
    bottom: 20,
    left: 12,
    right: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  infoContent: {
    flex: 1,
    marginRight: 12,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 4,
  },
  infoDescription: {
    fontSize: 12,
    color: "#666",
  },
  directionsBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#4285F4",
    justifyContent: "center",
    alignItems: "center",
  },
  directionsBtnText: {
    fontSize: 20,
  },
});
