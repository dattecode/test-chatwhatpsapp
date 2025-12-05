import { useNavigation } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { GoBackChatButtom } from "../../navigations/GoBackChatButtom/GoBackChatButtom";
import { GetAll } from "../../api/user";
import { useAuth } from "../../hooks/useAuth";
import { createChat, Search } from "../../components/Chat/";

export const CreateChatScreen = () => {
  const [users, setUsers] = useState(null);
  const [userResults, setUserResults] = useState(null);

  const { accessToken, user } = useAuth();
  const navigation = useNavigation();

  const handleGoClose = () => {
    navigation.goBack();
  };

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => <GoBackChatButtom create={handleGoClose} />,
    });
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const response = await GetAll(accessToken);
        const filterResponse = response.filter((item) => item._id !== user._id);
        setUsers(filterResponse);
        setUserResults(filterResponse);
      } catch (error) {
        console.error(error);
      }
    })();
  }, []);

  return (
    <View>
      <Search data={users} setSearch={setUserResults}/>
      <createChat.ListUSer users={userResults}/>
    </View>
  );
};
