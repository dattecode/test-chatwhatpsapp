import { View, Image, StyleSheet } from "react-native";
import { useRoute } from "@react-navigation/native";

export const ImageFullScreen = () => {
  const { params } = useRoute();

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: params.imageUrl }}
        style={styles.image}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    flex: 1,
    width: "100%",
  },
});
