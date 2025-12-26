import * as React from "react";
import type { ImageSourcePropType } from "react-native";
import { Image, StyleSheet, useWindowDimensions, View } from "react-native";
import Carousel from "react-native-reanimated-carousel";

export type BannerItem = {
  id: string;
  source: ImageSourcePropType;
};

type Props = {
  data: BannerItem[];
  height?: number;
  autoPlayIntervalMs?: number;
};

export const BannerCarousel = ({
  data,
  height = 120,
  autoPlayIntervalMs = 3500,
}: Props) => {
  const dimensions = useWindowDimensions();
  const screenWidth = dimensions.width;
  const bannerWidth = screenWidth - 40;
  const sideSpacing = 10;

  return (
    // Использую библиотеку react-native-reanimated-carousel
    <View style={styles.wrapper}>
      <Carousel<BannerItem>
        // loop делает карусель бесконечной
        loop
        // autoPlay и autoPlayInterval - автопрокрутка каждые n мс.
        // Также библиотека сама делает pause на время жеста пользователя и
        // перезапускает таймер после завершения свайпа.
        autoPlay
        autoPlayInterval={autoPlayIntervalMs}
        data={data}
        style={{ width: screenWidth, height }}
        itemWidth={bannerWidth}
        itemHeight={height}
        snapEnabled
        renderItem={({ item }) => {
          return (
            <View style={[styles.itemContainer, { width: bannerWidth - 10, height, marginHorizontal: sideSpacing + 15 }]}>
              <Image source={item.source} style={styles.image} resizeMode={"cover"} />
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
  },
  itemContainer: {
    borderRadius: 10,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
});
