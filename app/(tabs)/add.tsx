import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { LocationCoords, LostItem } from "../../types";
import { getAddressFromCoords, getCurrentLocation } from "../../utils/location";
import { saveItem } from "../../utils/storage";

const CATEGORIES = [
  "Electronics",
  "Luggage",
  "Clothing",
  "Accessories",
  "Documents",
  "Other",
];
const STATUS_OPTIONS = ["lost", "found"] as const;

export default function AddScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [gettingLocation, setGettingLocation] = useState(true);
  const [location, setLocation] = useState<LocationCoords | null>(null);
  const [address, setAddress] = useState<string>("");

  const [formData, setFormData] = useState<{
    title: string;
    description: string;
    category: string;
    status: "lost" | "found";
    size: string;
    color: string;
  }>({
    title: "",
    description: "",
    category: "Electronics",
    status: "lost",
    size: "",
    color: "",
  });

  useEffect(() => {
    const initLocation = async () => {
      try {
        const loc = await getCurrentLocation();
        if (loc) {
          setLocation(loc);
          const addr = await getAddressFromCoords(loc.latitude, loc.longitude);
          if (addr) {
            setAddress(addr);
          }
        }
      } catch (error) {
        console.error("Error getting location:", error);
        Alert.alert(
          "แจ้งเตือน",
          "ไม่สามารถรับตำแหน่งได้ กรุณาตรวจสอบการอนุญาต",
        );
      } finally {
        setGettingLocation(false);
      }
    };

    initLocation();
  }, []);

  const handleSubmit = async () => {
    if (!formData.title.trim()) {
      Alert.alert("ข้อมูลไม่ครบถ้วน", "กรุณาระบุชื่อของสิ่งของ");
      return;
    }

    if (!location) {
      Alert.alert("แจ้งเตือน", "ไม่สามารถระบุตำแหน่งได้");
      return;
    }

    setLoading(true);
    try {
      const newItem: LostItem = {
        id: Date.now().toString(),
        title: formData.title,
        description: formData.description,
        category: formData.category,
        status: formData.status,
        latitude: location.latitude,
        longitude: location.longitude,
        date: new Date().toISOString(),
        size: formData.size,
        color: formData.color,
      };

      await saveItem(newItem);
      Alert.alert("สำเร็จ", "โพสต์ของหายได้สำเร็จ", [
        {
          text: "ตกลง",
          onPress: () => router.push("/"),
        },
      ]);
    } catch (error) {
      Alert.alert("ข้อผิดพลาด", "ไม่สามารถบันทึกข้อมูลได้");
    } finally {
      setLoading(false);
    }
  };

  if (gettingLocation) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>กำลังรับตำแหน่ง...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Location Info */}
          <View style={styles.locationBox}>
            <Text style={styles.locationLabel}>📍 ตำแหน่งที่หาย</Text>
            <Text style={styles.locationValue}>
              {address || "ไม่พบที่อยู่"}
            </Text>
            <Text style={styles.coordinates}>
              {location &&
                `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`}
            </Text>
          </View>

          {/* Title */}
          <View style={styles.section}>
            <Text style={styles.label}>ชื่อสิ่งของ *</Text>
            <TextInput
              style={styles.input}
              placeholder="เช่น โทรศัพท์มือถือ iPhone 14"
              placeholderTextColor="#ccc"
              value={formData.title}
              onChangeText={(text) => setFormData({ ...formData, title: text })}
            />
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.label}>รายละเอียด</Text>
            <TextInput
              style={[styles.input, styles.textarea]}
              placeholder="อธิบายเพิ่มเติมเกี่ยวกับสิ่งของ..."
              placeholderTextColor="#ccc"
              value={formData.description}
              onChangeText={(text) =>
                setFormData({ ...formData, description: text })
              }
              multiline
              numberOfLines={4}
            />
          </View>

          {/* Category */}
          <View style={styles.section}>
            <Text style={styles.label}>หมวดหมู่</Text>
            <View style={styles.categoryContainer}>
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.categoryBtn,
                    formData.category === cat && styles.categoryBtnActive,
                  ]}
                  onPress={() => setFormData({ ...formData, category: cat })}
                >
                  <Text
                    style={[
                      styles.categoryBtnText,
                      formData.category === cat && styles.categoryBtnTextActive,
                    ]}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Status */}
          <View style={styles.section}>
            <Text style={styles.label}>สถานะ</Text>
            <View style={styles.statusContainer}>
              {STATUS_OPTIONS.map((status) => (
                <TouchableOpacity
                  key={status}
                  style={[
                    styles.statusBtn,
                    formData.status === status && styles.statusBtnActive,
                  ]}
                  onPress={() => setFormData((prev) => ({ ...prev, status }))}
                >
                  <Text
                    style={[
                      styles.statusBtnText,
                      formData.status === status && styles.statusBtnTextActive,
                    ]}
                  >
                    {status === "lost" ? "🔍 หายไป" : "✅ พบแล้ว"}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Additional Details */}
          <View style={styles.row}>
            <View style={[styles.section, { flex: 1, marginRight: 8 }]}>
              <Text style={styles.label}>ขนาด</Text>
              <TextInput
                style={styles.input}
                placeholder="เล็ก/กลาง/ใหญ่"
                placeholderTextColor="#ccc"
                value={formData.size}
                onChangeText={(text) =>
                  setFormData({ ...formData, size: text })
                }
              />
            </View>
            <View style={[styles.section, { flex: 1, marginLeft: 8 }]}>
              <Text style={styles.label}>สี</Text>
              <TextInput
                style={styles.input}
                placeholder="สีดำ, สีฟ้า, etc"
                placeholderTextColor="#ccc"
                value={formData.color}
                onChangeText={(text) =>
                  setFormData({ ...formData, color: text })
                }
              />
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Submit Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.submitBtn, loading && styles.submitBtnDisabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitBtnText}>📤 โพสต์ของหาย</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 100,
  },
  locationBox: {
    backgroundColor: "#E3F2FD",
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderLeftWidth: 4,
    borderLeftColor: "#007AFF",
  },
  locationLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1976D2",
    marginBottom: 8,
  },
  locationValue: {
    fontSize: 16,
    fontWeight: "500",
    color: "#1a1a1a",
    marginBottom: 4,
  },
  coordinates: {
    fontSize: 12,
    color: "#666",
    fontFamily: "Courier New",
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    borderWidth: 1,
    borderColor: "#ddd",
    color: "#1a1a1a",
  },
  textarea: {
    textAlignVertical: "top",
    paddingTop: 12,
  },
  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  categoryBtn: {
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 8,
  },
  categoryBtnActive: {
    backgroundColor: "#007AFF",
    borderColor: "#007AFF",
  },
  categoryBtnText: {
    fontSize: 13,
    color: "#666",
  },
  categoryBtnTextActive: {
    color: "#fff",
    fontWeight: "600",
  },
  statusContainer: {
    flexDirection: "row",
    gap: 12,
  },
  statusBtn: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    alignItems: "center",
  },
  statusBtnActive: {
    borderColor: "#007AFF",
    backgroundColor: "#E3F2FD",
  },
  statusBtnText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  statusBtnTextActive: {
    color: "#007AFF",
    fontWeight: "600",
  },
  row: {
    flexDirection: "row",
    marginHorizontal: -8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: "#666",
  },
  buttonContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
  submitBtn: {
    backgroundColor: "#007AFF",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  submitBtnDisabled: {
    opacity: 0.6,
  },
  submitBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
