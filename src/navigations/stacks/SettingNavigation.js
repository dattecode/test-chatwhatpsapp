import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { screens } from "../../utils";
import { styles } from "../Styles.styles";
import {
  ChangeFirstNameScreen,
  ChangeLastNameScreen,
  SettingScreen,
} from "../../screens/Setting";
import IconBack from "../../components/Navigation/IconBack";

export const SettingNavigation = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: styles.StackNavigationStyles.containtStyles,
        headerStyle: styles.StackNavigationStyles.headerStyle,
        headerTitleStyle: styles.StackNavigationStyles.headerTitleStyle,
        headerLeft: () => <IconBack />,
      }}
    >
      <Stack.Screen
        name={screens.tab.settings.settingScreen}
        component={SettingScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screens.tab.settings.changeFirstNameScreen}
        component={ChangeFirstNameScreen}
        options={{ title: "ChangeFirstName", presentation: "modal" }}
      />
      <Stack.Screen
        name={screens.tab.settings.changeLastNameScreen}
        component={ChangeLastNameScreen}
        options={{ title: "ChangeLastName", presentation: "modal" }}
      />
    </Stack.Navigator>
  );
};
