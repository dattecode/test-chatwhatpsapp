import { View, Image, Pressable } from "react-native";
import { styles } from "./photoScreen.styles";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faCheck, faClose } from "@fortawesome/free-solid-svg-icons";
import { useNavigation } from "@react-navigation/native";
import { SendMessageImage } from "../../../../api";
import { useAuth } from "../../../../hooks";
import { imageFormatUri } from "../../../../utils";

export const PhotoScreen = (props) => {
  const { photo, type, chatId } = props;
  const navigation = useNavigation();
  const { accessToken } = useAuth();

  const handleClosePhote = () => {
    navigation.goBack();
  };

  const handleSendPhoto = async () => {
    const result = imageFormatUri(photo);

    if (type === "chat") {
      await SendMessageImage(accessToken, chatId, result);
    }

    handleClosePhote();
  };

  return (
    <View style={styles.content}>
      <Image source={{ uri: photo }} style={styles.image} />
      <View style={styles.contentBtn}>
        <Pressable onPress={handleClosePhote} style={styles.btn}>
          <FontAwesomeIcon icon={faClose} size={40} color="white" />
        </Pressable>
        <Pressable onPress={handleSendPhoto} style={styles.btn}>
          <FontAwesomeIcon icon={faCheck} size={40} color="white" />
        </Pressable>
      </View>
    </View>
  );
};
