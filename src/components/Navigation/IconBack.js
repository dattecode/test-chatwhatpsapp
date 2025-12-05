import { Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";

const IconBack = () => {
  const navigation = useNavigation();

  return (
    <Pressable
      onPress={() => navigation.goBack()}
      style={{ marginRight: 20 }}
    >
      <FontAwesomeIcon icon={faChevronLeft} size={24} color="#333" />
    </Pressable>
  );
};
export default IconBack;
