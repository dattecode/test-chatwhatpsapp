import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { screens } from "../../utils";
import { styles } from "../Styles.styles";
import IconBack from "../../components/Navigation/IconBack";
import { GroupsScreens, CreateGroupScreen } from "../../screens/Groups";

export const GroupNavigation = () => {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: styles.StackNavigationStyles.containtStyles,
        headerStyle: styles.StackNavigationStyles.headerStyle,
        headerTitleStyle: styles.StackNavigationStyles.headerTitleStyle,
      }}
    >
      <Stack.Screen
        name={screens.tab.groups.groupsScreen}
        component={GroupsScreens}
        options={{ title: "Groups" }}
      />
      <Stack.Screen
        name={screens.tab.groups.createGroupScreen}
        component={CreateGroupScreen}
        options={{
          title: "Create Group",
          presentation: "modal",
          styles: styles.modalStyles,
        }}
      />
    </Stack.Navigator>
  );
};


