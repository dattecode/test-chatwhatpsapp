import { useController, useForm } from "react-hook-form";
import { View, TextInput, Pressable, Keyboard, Platform } from "react-native";
import { useAuth } from "../../../hooks";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { styles } from "./chatFormInput.styles";
import { useEffect, useState } from "react";
import { SendMessage } from "../../../api";
import { SendMedia } from "../SendMedia/SendMedia";

export const ChatFormInput = (props) => {
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  const { chatId } = props;
  const { accessToken } = useAuth();

  //formulario nuevo

  const { handleSubmit, control, reset } = useForm();
  const {
    field: { onChange, onBlur, value },
  } = useController({
    name: "message",
    control,
    defaultValue: "",
  });

  const handleSendMessage = async (data) => {
    if (data.message.length === 0) return;
    if (!data.message) return;

    const dataStructure = {
      message: data.message,
      chat_id: chatId,
    };

    await SendMessage(accessToken, dataStructure);

    reset();
  };

  useEffect(() => {
    const showKeyboard = Keyboard.addListener("keyboardDidShow", (e) => {
      const { startCoordinates } = e;
      if (Platform.OS === "ios") {
        setKeyboardHeight(startCoordinates.height + 85);
      }
    });

    const hideKeyboard = Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardHeight(0);
    });

    return () => {
      showKeyboard.remove();
      hideKeyboard.remove();
    };
  }, []);

  return (
    <View style={styles.container}>
      <SendMedia chatId={chatId} />
      <TextInput
        style={[styles.input, { marginBottom: keyboardHeight }]}
        placeholder="...."
        onBlur={onBlur}
        onChangeText={onChange}
        value={value}
      />
      <Pressable onPress={handleSubmit(handleSendMessage)}>
        <FontAwesomeIcon icon={faPaperPlane} color="#3674B5" size={30} />
      </Pressable>
    </View>
  );
};
