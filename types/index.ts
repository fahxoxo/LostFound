export interface LostItem {
  id: string;
  title: string;
  description: string;
  category: string;
  latitude: number;
  longitude: number;
  imageUrl?: string;
  date: string;
  status: "lost" | "found";
  color?: string;
  size?: string;
}

export interface LocationCoords {
  latitude: number;
  longitude: number;
}
