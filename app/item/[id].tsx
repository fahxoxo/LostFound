import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Linking,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { MapViewComponent } from "../../components/MapView";
import { LostItem } from "../../types";
import { getItems } from "../../utils/storage";

export default function ItemDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [item, setItem] = useState<LostItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        if (!id) return;
        const items = await getItems();
        const found = items.find((i) => i.id === id);
        if (found) {
          setItem(found);
        } else {
          Alert.alert("ข้อผิดพลาด", "ไม่พบรายการนี้");
          router.back();
        }
      } catch (error) {
        Alert.alert("ข้อผิดพลาด", "ไม่สามารถโหลดข้อมูลได้");
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  const handleShare = () => {
    if (!item) return;
    const shareText = `${item.title}\n\n${item.description}\n\nหมวดหมู่: ${item.category}\nสถานะ: ${
      item.status === "lost" ? "หายไป" : "พบแล้ว"
    }`;
    Linking.openURL(
      `whatsapp://send?text=${encodeURIComponent(shareText)}`,
    ).catch(() => {
      Alert.alert("ไม่สามารถเปิด WhatsApp ได้");
    });
  };

  const handleDirections = () => {
    if (!item) return;
    const url = `https://www.google.com/maps/dir/?api=1&destination=${item.latitude},${item.longitude}`;
    Linking.openURL(url);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      </SafeAreaView>
    );
  }

  if (!item) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>ไม่พบรายการ</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Map Preview */}
        <View style={styles.mapContainer}>
          <MapViewComponent
            items={[item]}
            currentLocation={{
              latitude: item.latitude,
              longitude: item.longitude,
            }}
            selectedItem={item}
          />
        </View>

        {/* Details */}
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>{item.title}</Text>
              <View style={styles.statusBadgeContainer}>
                <View
                  style={[
                    styles.statusBadge,
                    {
                      backgroundColor:
                        item.status === "lost" ? "#FF6B6B" : "#51CF66",
                    },
                  ]}
                >
                  <Text style={styles.statusBadgeText}>
                    {item.status === "lost" ? "🔍 หายไป" : "✅ พบแล้ว"}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>รายละเอียด</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>

          {/* Details Grid */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>ข้อมูล</Text>
            <View style={styles.detailsGrid}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>หมวดหมู่</Text>
                <Text style={styles.detailValue}>{item.category}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>วันที่</Text>
                <Text style={styles.detailValue}>
                  {new Date(item.date).toLocaleDateString("th-TH")}
                </Text>
              </View>
              {item.size && (
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>ขนาด</Text>
                  <Text style={styles.detailValue}>{item.size}</Text>
                </View>
              )}
              {item.color && (
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>สี</Text>
                  <Text style={styles.detailValue}>{item.color}</Text>
                </View>
              )}
            </View>
          </View>

          {/* Location */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📍 ตำแหน่ง</Text>
            <Text style={styles.coordinates}>
              {item.latitude.toFixed(6)}, {item.longitude.toFixed(6)}
            </Text>
          </View>

          {/* Action Buttons */}
          <View style={styles.section}>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={handleDirections}
            >
              <Text style={styles.actionBtnText}>🗺️ ดูแผนที่</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionBtnSecondary}
              onPress={handleShare}
            >
              <Text style={styles.actionBtnSecondaryText}>
                💬 แชร์ใน WhatsApp
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginTop: 50,
  },
  mapContainer: {
    height: 300,
    backgroundColor: "#f0f0f0",
  },
  content: {
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 8,
  },
  statusBadgeContainer: {
    flexDirection: "row",
    gap: 8,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  statusBadgeText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  detailsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -8,
  },
  detailItem: {
    width: "50%",
    paddingHorizontal: 8,
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 12,
    color: "#999",
    marginBottom: 4,
    fontWeight: "500",
  },
  detailValue: {
    fontSize: 14,
    color: "#1a1a1a",
    fontWeight: "500",
  },
  coordinates: {
    fontSize: 13,
    color: "#666",
    fontFamily: "Courier New",
    backgroundColor: "#f0f0f0",
    padding: 12,
    borderRadius: 6,
  },
  actionBtn: {
    backgroundColor: "#007AFF",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 12,
  },
  actionBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  actionBtnSecondary: {
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#007AFF",
  },
  actionBtnSecondaryText: {
    color: "#007AFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
