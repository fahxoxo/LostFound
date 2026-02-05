import { Tabs } from "expo-router";
import React from "react";
import { StyleSheet } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarActiveTintColor: "#007AFF",
        tabBarInactiveTintColor: "#999",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "หน้าหลัก",
          tabBarLabel: "หน้าหลัก",
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>🏠</Text>
          ),
          headerTitle: "Lost & Found",
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: "แผนที่",
          tabBarLabel: "แผนที่",
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>🗺️</Text>
          ),
          headerTitle: "ดูแผนที่",
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          title: "โพสต์",
          tabBarLabel: "โพสต์",
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>➕</Text>
          ),
          headerTitle: "โพสต์ของหาย",
        }}
      />
    </Tabs>
  );
}

import { Text } from "react-native";

const styles = StyleSheet.create({
  tabBar: {
    height: 60,
    paddingBottom: 8,
    paddingTop: 8,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
  tabBarLabel: {
    fontSize: 12,
    marginTop: 4,
  },
});
