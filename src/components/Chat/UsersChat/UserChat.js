import { View, Text, Image, TouchableOpacity } from "react-native";
import { styles } from "./userChat.styles";
import { useAuth } from "../../../hooks/useAuth";
import { useEffect, useState } from "react";
import { screens, socket } from "../../../utils";
import { useNavigation } from "@react-navigation/native";
import {
  LastChatMessage,
  GetTotalChatMessages,
  UnreadMessages,
  DeleteChat,
  GetActiveChat,
} from "../../../api";
import { AlertModal } from "../../Shared";
import { verificAvatar } from "../../../utils";

export const UserChat = ({ chat, reload, upToChat }) => {
  const [otherUser, setOtherUser] = useState(null);
  const { user, accessToken } = useAuth();
  const [chatAvatar, setChatAvatar] = useState("");

  //states de ultimo mensaje y tiempo de envío
  const [lastMessage, setLastMessage] = useState("");
  const [typeMessage, setTypeMessage] = useState("");
  const [lastMessageTime, setLastMessageTime] = useState(null);
  const [totalUnreadMessages, setTotalUnreadMessages] = useState(null);

  //state de alert
  const [showAlert, setShowAlert] = useState(false);
  const navigation = useNavigation();

  //COMPONENETES DE LOGICA
  const filterTimeMessage = (time) => {
    const theTime = time
      .split("T")[1]
      .split(".")[0]
      .split(":")
      .slice(0, 2)
      .join(":");
    setLastMessageTime(theTime);
  };

  const openTochat = (chatId) => {
    setTotalUnreadMessages(0);
    navigation.navigate(screens.global.chatScreen, { chatId });
  };

  //COMPONENTES DE DATOS PRIVADOS
  //filtro de usuario
  const filterOtherUser = () => {
    if (chat && chat.participant_1 !== user._id) {
      setOtherUser(chat.participant_1);
      verificAvatar(chat.participant_1, setChatAvatar);
    }
    if (chat && chat.participant_2 !== user._id) {
      setOtherUser(chat.participant_2);
      verificAvatar(chat.participant_2, setChatAvatar);
    }
  };

  //obteniendo ultimos mensaje con horario
  const getInfoLastMessage = async () => {
    try {
      const response = await LastChatMessage(accessToken, chat._id);
      setLastMessage(response.message);
      setTypeMessage(response.type);
      filterTimeMessage(response.updatedAt);
    } catch (error) {
      console.log(error);
    }
  };

  const getTotalMenssagges = async () => {
    const response = await GetTotalChatMessages(accessToken, chat._id);

    const TotalReadMessages = await UnreadMessages(chat._id);

    setTotalUnreadMessages(response.total - TotalReadMessages);
  };

  //modal de cierre

  const handleModalClose = () => {
    setShowAlert((prevState) => !prevState);
  };

  const deleteChat = async () => {
    await DeleteChat(accessToken, chat._id);
    reload();
    handleModalClose();
  };

  //effect de filtro
  useEffect(() => {
    filterOtherUser();
    getInfoLastMessage();
    getTotalMenssagges();
  }, []);

  //socket
  const newMessage = async (newMessage) => {
    const activeChatId = await GetActiveChat();
    if (newMessage.chat === chat._id) {
      setLastMessage(newMessage.message);
      setTypeMessage(newMessage.type);
      upToChat(chat._id);
    }
    if (activeChatId !== chat._id) {
      getTotalMenssagges();
    }
  };

  useEffect(() => {
    socket.emit("subscribe", `${chat._id}_notify`);
    socket.on("message_notify", newMessage);

    return () => {
      socket.emit("unsubscribe", `${chat._id}_notify`);
      socket.off("message_notify", newMessage);
    };
  }, [chat]);

  //render
  return (
    <>
      {showAlert && (
        <AlertModal
          onClose={handleModalClose}
          title={"Elimiar"}
          textMessage={`¿Desea eliminar el chat con ${otherUser.email}?`}
          action={deleteChat}
        />
      )}
      {otherUser && chatAvatar && (
        <TouchableOpacity
          style={styles.container}
          onPress={() => openTochat(chat._id)}
          onLongPress={handleModalClose}
        >
          <Image
            style={styles.image}
            source={{ uri: chatAvatar }}
            onError={(error) =>
              console.log("Error al cargar la imagen:", error.nativeEvent.error)
            }
          />
          <View style={styles.contentInfo}>
            <View>
              <View>
                <Text style={styles.email}>{otherUser.email}</Text>
              </View>
              <View>
                <Text numberOfLines={1}>
                  {lastMessage
                    ? typeMessage === "text"
                      ? lastMessage
                      : "Imagen"
                    : "Sin mensajes"}
                </Text>
              </View>
            </View>

            <View>
              <Text style={styles.time}>{lastMessageTime}</Text>
              {totalUnreadMessages > 0 && (
                <View>
                  <Text style={styles.unreadMessages}>
                    {totalUnreadMessages > 99 ? "99+" : totalUnreadMessages}
                  </Text>
                </View>
              )}
            </View>
          </View>
        </TouchableOpacity>
      )}
    </>
  );
};
