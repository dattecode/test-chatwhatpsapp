import { View, Text, Image, TouchableOpacity } from "react-native";
import { styles } from "./groupCard.styles";
import { useEffect, useState } from "react";
import {
  filterTimeMessage,
  socket,
  verificAvatarGroup,
} from "../../../../utils";
import { useAuth } from "../../../../hooks/useAuth";
import {
  ExitGroup,
  GetActiveChat,
  GetTotalGroupMessages,
  UnreadMessages,
} from "../../../../api";
import { AlertModal } from "../../../Shared";
import { useNavigation } from "@react-navigation/native";
import { screens } from "../../../../utils";

export const GroupCard = (props) => {
  const { group, upToChat, reload } = props;
  const { accessToken } = useAuth();

  const navigation = useNavigation();

  const [avatarUrl, setAvatarUrl] = useState(null);
  const [lastMessage, setLastMessage] = useState("......");
  const [typeMessage, setTypeMessage] = useState("");
  const [lastMessageDate, setLastMessageDate] = useState("00:00");
  const [totalUnreadMessages, setTotalUnreadMessages] = useState(0);

  const [showAlert, setShowAlert] = useState(false);

  const reloadModalState = () => {
    setShowAlert(!showAlert);
  };

  const HandleCardPress = () => {
    // Handle card press logic here
    navigation.navigate(screens.global.groupScreen, {
      groupId: group._id,
    });
  };

  const setterTotalUnreadMessages = async () => {
    // Logic to set total unread messages
    const messages = await GetTotalGroupMessages(accessToken, group._id);

    const totalRead = await UnreadMessages(group._id);

    const setTotal = messages.totalMessages - totalRead;

    setTotalUnreadMessages(setTotal);
  };

  const setterLastMessage = async () => {
    if (group.lastMessage) {
      setLastMessage(group.lastMessage.message);
      setLastMessageDate(filterTimeMessage(group.lastMessage.createdAt));
      setterTotalUnreadMessages();
    }
  };

  const exitToGroup = async () => {
    await ExitGroup(accessToken, group._id);

    reloadModalState();
    reload();
  };

  useEffect(() => {
    verificAvatarGroup(group.image, setAvatarUrl);
    setterLastMessage();
  }, []);

  // configuracion del sort con las suscribsion de mensajes nuevos
  const newMessage = async (newMessage) => {
    const getActiveChat = await GetActiveChat();

    const verificId = newMessage.group === group._id;

    if (verificId) {
      setLastMessage(newMessage.message);
      setTypeMessage(newMessage.type);
      setLastMessageDate(filterTimeMessage(newMessage.createdAt));

      upToChat(group._id);
    }

    if (getActiveChat !== group._id || getActiveChat === null) {
      setterTotalUnreadMessages();
    }
  };

  const renderPreview = () => {
    switch (typeMessage) {
      case "text":
        return lastMessage;
      case "image":
        return "📷 Imagen";
      case "file":
        return "📎 Archivo";
      default:
        return lastMessage;
    }
  };

  useEffect(() => {
    socket.emit("subscribe", `${group._id}_notify`);
    socket.on("message_notify", newMessage);

    return () => {
      socket.emit("unsubscribe", `${group._id}_notify`);
      socket.off("message_notify", newMessage);
    };
  }, [group]);

  return (
    <>
      {showAlert && (
        <AlertModal
          onClose={reloadModalState}
          title={"Elimiar"}
          textMessage={`¿Desea salir del grupo ${group.name}?`}
          action={exitToGroup}
        />
      )}
      <TouchableOpacity
        style={styles.container}
        onPress={HandleCardPress}
        onLongPress={reloadModalState}
      >
        <View style={styles.imageContainer}>
          <Image source={{ uri: avatarUrl }} style={styles.image} />
          <View>
            <Text style={styles.name}>{group.name}</Text>
            <Text style={styles.lastMessage} numberOfLines={1}>
              {renderPreview()}
            </Text>
          </View>
        </View>

        <View>
          <Text style={styles.lastMessageDate}>{lastMessageDate}</Text>
          {totalUnreadMessages > 0 && (
            <View style={styles.unreadMessagesContainer}>
              <Text style={styles.unreadMessagesText}>
                {totalUnreadMessages}
              </Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    </>
  );
};
