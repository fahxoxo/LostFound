import * as Location from "expo-location";
import { LocationCoords } from "../types";

export const getCurrentLocation = async (): Promise<LocationCoords | null> => {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      console.error("Permission to access location was denied");
      return null;
    }

    const location = await Location.getCurrentPositionAsync({});
    return {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    };
  } catch (error) {
    console.error("Error getting location:", error);
    return null;
  }
};

export const getAddressFromCoords = async (
  latitude: number,
  longitude: number,
): Promise<string | null> => {
  try {
    const results = await Location.reverseGeocodeAsync({
      latitude,
      longitude,
    });

    if (results && results.length > 0) {
      const { name, street, city, region } = results[0];
      return `${street || name || ""} ${city || ""} ${region || ""}`.trim();
    }
    return null;
  } catch (error) {
    console.error("Error getting address:", error);
    return null;
  }
};

export const getCoordsByAddress = async (
  address: string,
): Promise<LocationCoords | null> => {
  try {
    const results = await Location.geocodeAsync(address);
    if (results && results.length > 0) {
      return {
        latitude: results[0].latitude,
        longitude: results[0].longitude,
      };
    }
    return null;
  } catch (error) {
    console.error("Error geocoding address:", error);
    return null;
  }
};
