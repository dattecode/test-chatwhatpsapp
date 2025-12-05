import { View, Pressable } from "react-native";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faPlusCircle } from "@fortawesome/free-solid-svg-icons";

export const CreateChatButtom = ({ create }) => {
  return (
    <Pressable
        onPress={create}
    >
      <FontAwesomeIcon
        icon={faPlusCircle}
        size={30}
        onPress={create}
        color="#3674B5"
      />
    </Pressable>
  );
};
