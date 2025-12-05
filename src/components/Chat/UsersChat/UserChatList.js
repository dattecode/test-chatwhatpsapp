import { ScrollView, StyleSheet, View } from "react-native";
import { GetMeChats } from "../../../api/chat";
import { useAuth } from "../../../hooks/useAuth";
import { UserChat } from "./UserChat";
import { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { LoadingScreen } from "../../Shared";
import { InputSearch } from "../../../hooks/InputSearch";
import { useForm } from "react-hook-form";

export const UserChatList = () => {
  const { accessToken, user } = useAuth();
  const [meChats, setMeChats] = useState([]);
  const [chats, setChats] = useState([]);
  const [onReload, setOnReload] = useState(false);

  const reload = () => {
    setOnReload(!onReload);
  };

  const getMeChats = async () => {
    const response = await GetMeChats(accessToken);

    const result = response.sort(
      (a, b) => new Date(b.last_message_date) - new Date(a.last_message_date)
    );
    setMeChats(result);
    setChats(result);
  };

  const upToChat = (chatId) => {
    const data = chats;
    const formIndex = data.map((item) => item._id).indexOf(chatId);
    const toIndex = 0;

    const element = data.splice(formIndex, 1)[0];
    data.splice(toIndex, 0, element);
    setMeChats([...data]);
    setChats([...data]);
  };

  //control del formulario
  const { control } = useForm();

  const filtOtherUser = (chat) => {
    if (chat.participant_1._id !== user._id) {
      return chat.participant_1;
    }
    return chat.participant_2;
  };

  const handleSearch = (searchData) => {
    const result = chats.filter((item) =>
      filtOtherUser(item).email.includes(searchData.toLowerCase())
    );

    setMeChats(result);
  };

  useFocusEffect(
    useCallback(() => {
      getMeChats();
    }, [onReload])
  );

  if (!meChats || meChats.length === 0) {
    return <LoadingScreen />;
  }

  return (
    <ScrollView style={styles.content}>
      {meChats.length > 0 && (
        <View style={styles.contentSearch}>
          <InputSearch
            control={control}
            onChange={handleSearch}
            text="Email Del Usuario"
            name="search"
          />
        </View>
      )}
      {meChats.length > 0 &&
        meChats.map((chat) => (
          <UserChat
            key={chat._id}
            chat={chat}
            reload={reload}
            upToChat={upToChat}
          />
        ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: {
    minHeight: "100%",
  },
  contentSearch: {
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderBottomColor: "#3674B5",
    borderBottomWidth: 3,
    backgroundColor: "white",
  },
});
