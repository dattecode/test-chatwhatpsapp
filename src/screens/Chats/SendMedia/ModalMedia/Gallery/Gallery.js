import { faImage } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { View, Text, Pressable } from "react-native";
import { styles } from "./../modaleMedia.styles";
import * as ImagePicker from "expo-image-picker";
import { imageFormatUri } from "../../../../../utils";
import { SendMessageImage } from "../../../../../api/chatMessage";
import { useAuth } from "../../../../../hooks/useAuth";

export const Gallery = (props) => {
  const { chatId } = props;
  const { accessToken } = useAuth();

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    console.log(result);

    const imageUri = imageFormatUri(result.assets[0].uri);
    const response = await SendMessageImage(accessToken, chatId, imageUri);
    const resultRes = await response.json();

    if (response.status !== 200) throw resultRes;
  };

  return (
    <Pressable style={styles.btnCont} onPress={pickImage}>
      <Text style={styles.text}>galleria</Text>

      <FontAwesomeIcon
        icon={faImage}
        size={250}
        color="#ffffff"
        onPress={pickImage}
      />
    </Pressable>
  );
};
