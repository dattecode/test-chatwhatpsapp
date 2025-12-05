import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { screens } from "../../utils";
import { styles } from "../Styles.styles";
import { IconBack } from "../../components/Navigation/IconBack";
import { ChatsScreen, CreateChatScreen } from "../../screens/Chats";
import { Platform } from "react-native";

export const ChatNavigation = () => {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: styles.StackNavigationStyles.containtStyles,
        headerStyle: styles.StackNavigationStyles.headerStyle,
        headerTitleStyle: styles.StackNavigationStyles.headerTitleStyle,
        headerLeft: Platform.OS === "ios" ? IconBack : null,
      }}
    >
      <Stack.Screen
        name={screens.tab.chats.chatScreen}
        component={ChatsScreen}
        options={{ title: "Chats",  }}
      />
      <Stack.Screen
        name={screens.tab.chats.createChatScreen}
        component={CreateChatScreen}
        options={{
          title: "Chat",
          presentation: "modal",
          styles: styles.modalStyles,
        }}
      />
    </Stack.Navigator>
  );
};
