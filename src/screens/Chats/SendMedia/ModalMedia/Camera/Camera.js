import { View, Text, Pressable } from "react-native";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faCamera } from "@fortawesome/free-solid-svg-icons";
import { styles } from "../modaleMedia.styles";
import { useNavigation } from "@react-navigation/native";
import { screens } from "../../../../../utils";

export const Camera = (props) => {
  const { chatId } = props;
  const navigation = useNavigation();

  const handleModal = async () => {
    navigation.navigate(screens.global.camareScreen, {
      id: chatId,
      type: "chat",
    });
  };

  return (
    <Pressable style={styles.btnCont} onPress={handleModal}>
      <Text style={styles.text}>Camara</Text>
      <View>
        <FontAwesomeIcon icon={faCamera} size={190} color="#ffffff" />
      </View>
    </Pressable>
  );
};
