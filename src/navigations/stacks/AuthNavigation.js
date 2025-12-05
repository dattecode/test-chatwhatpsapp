import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  AuthStartScreen,
  LoginScreen,
  RegisterScreen,
} from "../../screens/Auth";
import { screens } from "../../utils";
import IconBack from "../../components/Navigation/IconBack";
import { styles } from "../Styles.styles";
import { Platform } from "react-native";

const Stack = createNativeStackNavigator();

export const AuthNavigation = () => {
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
        name={screens.auth.authStartScreen}
        component={AuthStartScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screens.auth.loginScreen}
        component={LoginScreen}
        options={{ title: "Inicio de sesión" }}
      />
      <Stack.Screen
        name={screens.auth.registerScreen}
        component={RegisterScreen}
        options={{ title: "Registrarse" }}
      />
    </Stack.Navigator>
  );
};
