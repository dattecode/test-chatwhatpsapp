import { View, Text, StyleSheet } from "react-native";
import { useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import { CreateChatButtom } from "../../navigations/CreateChatButtom";
import {UserChatList} from "../../components/Chat";
import {screens} from "../../utils";

export const ChatsScreen = () => {
  const navigation = useNavigation();
  
  const createNavigationChat = () => {
    navigation.navigate(screens.tab.chats.createChatScreen);
  };

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => <CreateChatButtom create={createNavigationChat}/>,
    });
  }, []);

  return (
    <View style={styles.content}>
      <UserChatList/>
    </View>
  );
};

const styles = StyleSheet.create({
  content:{
    flex: 1
  }
});