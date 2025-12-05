import { View, Text, Modal, Pressable } from "react-native";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { styles } from "./sendMedia.styles";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { screens } from "../../../utils";

export const SendMedia = (props) => {
  const { chatId } = props;

  const navigation = useNavigation();

  const handleModal = () => {
    navigation.navigate(screens.global.sendMediaScreen, { chatId });
  };

  return (
    <Pressable style={styles.btn} onPress={handleModal}>
      <FontAwesomeIcon icon={faPlus} size={25} color="#3674B5" />
    </Pressable>
  );
};
