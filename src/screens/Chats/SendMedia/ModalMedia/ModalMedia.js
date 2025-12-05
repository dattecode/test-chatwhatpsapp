import { View, Text, Pressable } from "react-native";
import { useRoute } from "@react-navigation/native";
import { styles } from "./modaleMedia.styles";
import { Gallery } from "./Gallery";
import { Camera } from "./Camera";


export const ModalMedia = () => {
  const {
    params: { chatId },
  } = useRoute();

  return (
    <View style={styles.container}>
      <Gallery chatId={chatId}/>
      <Camera chatId={chatId}/>
    </View>
  );
};
