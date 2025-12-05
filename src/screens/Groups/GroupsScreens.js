import { View, Text } from "react-native";
import { screens } from "../../utils";
import { CreateChatButtom } from "../../navigations/CreateChatButtom/CreateChatButtom";
import { useNavigation } from "@react-navigation/native";
import { useEffect } from "react";
import { GroupsList } from "../../components/Group/GroupsList/GroupsList";

export const GroupsScreens = () => {

  const navigation = useNavigation();

    const createNavigationGroup = () => {
    navigation.navigate(screens.tab.groups.createGroupScreen);
  };

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => <CreateChatButtom create={createNavigationGroup} />,
    });
  }, []);

  useEffect(() => {
    
  }, []);

  return (
    <View>
      <GroupsList/>
    </View>
  );
};
