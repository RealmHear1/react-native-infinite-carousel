import { StatusBar } from "expo-status-bar";
import * as React from "react";
import { StyleSheet, Text, View } from "react-native";
import { BannerCarousel, type BannerItem } from "../components/BannerCarousel";

export default function Index() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark"/>
      <Text style={styles.title}>Карусель из баннеров</Text>
      <BannerCarousel data={BANNERS} />
    </View>
  );
}

// Подключаем изображения, тут просто лежат в assets
const BANNERS: BannerItem[] = [
  { id: "1", source: require("../assets/images/mountain1.jpg") },
  { id: "2", source: require("../assets/images/mountain2.jpg") },
  { id: "3", source: require("../assets/images/mountain3.jpg") },
  { id: "4", source: require("../assets/images/nature1.jpg") },
  { id: "5", source: require("../assets/images/nature2.jpg") },
];

const styles = StyleSheet.create({
  container: {
    paddingTop: 80,
  },
  title: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
