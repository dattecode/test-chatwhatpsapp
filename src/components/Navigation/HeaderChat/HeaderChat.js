import { View, Text, Pressable, Image, TouchableOpacity } from "react-native";
import { styles } from "./headerChat.style";
import { useNavigation } from "@react-navigation/native";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faCaretLeft, faTrash } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { GetDataChat } from "../../../api";
import { useAuth } from "../../../hooks";
import { verificAvatar } from "../../../utils/avatarVeri";
import { AlertModal } from "../../Shared";
import { DeleteChat } from "../../../api";
import { screens } from "../../../utils";

export const HeaderChat = (props) => {
  const { chatId } = props;

  //states
  const [dataOtherUser, setdataOtherUser] = useState(null);
  const [avatar, setAvatar] = useState(null);
  const [showAlert, setShowAlert] = useState(false);

  const { accessToken, user } = useAuth();
  const navigation = useNavigation();

  //alert Modal
  const handleAlertModal = () => {
    setShowAlert((prev) => !prev);
    console.log(showAlert);
  };
  const handleGoBack = () => {
    navigation.goBack();
  };

  //informacion del usuario
  const userProfileNavigation = () => {
    navigation.navigate(screens.global.userProfileScreen, {
      userId: dataOtherUser._id,
    });
  };

  //logica
  const getData = async (accessToken, chatId) => {
    const response = await GetDataChat(accessToken, chatId);
    const otherUser =
      user._id === response.participant_1._id
        ? response.participant_2
        : response.participant_1;

    setdataOtherUser(otherUser);
    verificAvatar(otherUser, setAvatar);
  };

  const deleteTheChat = async () => {
    await DeleteChat(accessToken, chatId);
    handleAlertModal();
    handleGoBack();
  };

  useEffect(() => {
    getData(accessToken, chatId);
  }, []);

  return (
    <>
      {showAlert && (
        <AlertModal
          onClose={handleAlertModal}
          action={deleteTheChat}
          title={"Eliminar chat"}
          textMessage={`¿Desea eliminar el chat con ${dataOtherUser?.email}?`}
        />
      )}
      <View style={styles.container}>
        <View style={styles.content}>
          <Pressable onPress={handleGoBack}>
            <FontAwesomeIcon icon={faCaretLeft} size={30} color="#3674B5" />
          </Pressable>
          <TouchableOpacity style={styles.user} onPress={userProfileNavigation}>
            <Image style={styles.avatar} source={{ uri: avatar }} />
            <Text style={styles.name}>
              {dataOtherUser?.firstName
                ? `${dataOtherUser?.firstName}`
                : dataOtherUser?.email}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.content}>
          <Pressable onPress={handleAlertModal}>
            <FontAwesomeIcon icon={faTrash} size={25} color="#3674B5" />
          </Pressable>
        </View>
      </View>
    </>
  );
};
