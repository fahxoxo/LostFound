import { LostItem } from "../types";

// Mock API functions - can be replaced with real backend
const mockItems: LostItem[] = [
  {
    id: "1",
    title: "โทรศัพท์มือถือ iPhone สีดำ",
    description: "วางหายที่สถานีรถไฟ ยังใช้งานได้ดี",
    category: "Electronics",
    latitude: 13.7563,
    longitude: 100.5018,
    date: new Date().toISOString(),
    status: "lost",
  },
  {
    id: "2",
    title: "กระเป๋าสีน้ำเงิน",
    description: "กระเป๋าเดินทางขนาดกลาง มีสติกเกอร์ติดอยู่",
    category: "Luggage",
    latitude: 13.746,
    longitude: 100.5038,
    date: new Date().toISOString(),
    status: "lost",
  },
];

export const fetchLostItems = async (): Promise<LostItem[]> => {
  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockItems;
  } catch (error) {
    console.error("Error fetching items:", error);
    return [];
  }
};

export const fetchItemById = async (id: string): Promise<LostItem | null> => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return mockItems.find((item) => item.id === id) || null;
  } catch (error) {
    console.error("Error fetching item:", error);
    return null;
  }
};

export const searchNearbyItems = async (
  latitude: number,
  longitude: number,
  radiusKm: number = 5,
): Promise<LostItem[]> => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500));

    return mockItems.filter((item) => {
      const distance = calculateDistance(
        latitude,
        longitude,
        item.latitude,
        item.longitude,
      );
      return distance <= radiusKm;
    });
  } catch (error) {
    console.error("Error searching items:", error);
    return [];
  }
};

// Haversine formula to calculate distance between two coordinates
function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}
