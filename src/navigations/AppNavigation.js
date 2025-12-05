import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ButtonTabNavigation } from "./ButtomTabNavigation";
import {
  UserProfileScreen,
  CamareScreen,
  ImageFullScreen,
} from "../screens/Global";
import {
  GroupProfileScreen,
  AddUserGroupScreen,
  ChangeNameGroupScreen,
  GroupScreen,
} from "../screens/Groups";
import { ChatScreen } from "../screens/Chats";
import { screens, initSocket } from "../utils";
import { styles } from "./Styles.styles";
import { ModalMedia } from "../screens/Chats/SendMedia/ModalMedia/ModalMedia";


initSocket();

const Stack = createNativeStackNavigator();

const AppNavigation = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={screens.tab.root}
        component={ButtonTabNavigation}
        options={{ headerShown: false, ...styles.StackNavigationStyles }}
      />
      <Stack.Screen
        name={screens.global.chatScreen}
        component={ChatScreen}
        options={{ headerShown: false, ...styles.StackNavigationStyles }}
      />
      <Stack.Screen
        name={screens.global.groupScreen}
        component={GroupScreen}
        options={{ headerShown: false }}
      />
      {/* Modals */}
      <Stack.Group
        screenOptions={{ presentation: "modal", ...styles.modalStyles }}
      >
        <Stack.Screen
          name={screens.global.userProfileScreen}
          component={UserProfileScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={screens.global.camareScreen}
          component={CamareScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={screens.global.imageFullScreen}
          component={ImageFullScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={screens.global.addUserGroupScreen}
          component={AddUserGroupScreen}
          options={{ title: "Add User" }}
        />
        <Stack.Screen
          name={screens.global.groupProfileScreen}
          component={GroupProfileScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={screens.global.changeNameGroupScreen}
          component={ChangeNameGroupScreen}
          options={{ title: "Change Name" }}
        />
        <Stack.Screen
        name={screens.global.sendMediaScreen}
        component={ModalMedia}
        options={{ headerShown: false }}
        />
      </Stack.Group>
    </Stack.Navigator>
  );
};

export default AppNavigation;
