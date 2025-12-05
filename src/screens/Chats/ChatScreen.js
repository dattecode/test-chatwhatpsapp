import { View } from "react-native";
import { useRoute } from "@react-navigation/native";
import { HeaderChat } from "../../components/Navigation";
import { useEffect, useState } from "react";
import { useAuth } from "../../hooks";
import {
  ActiveChat,
  GetMeMessages,
  RemoveActiveChat,
  SetTotalReadMessages,
} from "../../api";
import { LoadingScreen } from "../../components/Shared";
import { ListMessages } from "../../components/Chat";
import { socket } from "../../utils";
import { ChatFormInput } from "./ChatFormInput/ChatFormInput";

export const ChatScreen = () => {
  const {
    params: { chatId },
  } = useRoute();
  const [meMessages, setMeMessages] = useState(null);
  const { accessToken } = useAuth();

  const getAllMessages = async () => {
    const response = await GetMeMessages(accessToken, chatId);
    setMeMessages(response.messages);
    SetTotalReadMessages(chatId, response.messages.length);
  };

  useEffect(() => {
    (async () => {
      ActiveChat(chatId);
    })();

    return async () => {
      await RemoveActiveChat();
    };
  }, [chatId]);

  useEffect(() => {
    getAllMessages();
    return async () => {
      await SetTotalReadMessages(chatId, meMessages.length);
    };
  }, [chatId]);

  useEffect(() => {
    socket.emit("subscribe", chatId);
    socket.on("message", newMessage);

    return () => {
      socket.emit("unsubscribe", chatId);
      socket.off("message", newMessage);
    };
  }, [chatId, meMessages]);

  const newMessage = (newMessage) => {
    setMeMessages([...meMessages, newMessage]);
  };

  if (!meMessages) return <LoadingScreen />;

  return (
    <>
      <HeaderChat chatId={chatId} />
      <View style={{ flex: 1 }}>
        <ListMessages messages={meMessages} />
        <ChatFormInput chatId={chatId} />
      </View>
    </>
  );
};
