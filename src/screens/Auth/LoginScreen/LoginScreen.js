import { View, Text, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { screens } from "../../../utils";
import { styles } from "./loginScreen.style";
import { LoginForm } from "../../../components/Auth";

export const LoginScreen = () => {
  const navigation = useNavigation();

  const goToRegister = () => {
    navigation.navigate(screens.auth.registerScreen);
  };

  return (
    <View style={styles.content}>
      <Text style={styles.title}>Entra a tu cuenta</Text>
      {/** TODO: formulario */}

      <LoginForm/>
      
      <Pressable onPress={goToRegister}>
        <Text style={styles.register}>Registrarse</Text>
      </Pressable>

      <Text style={styles.description}>Debes tener al menos 18 años de edad para registrarte</Text>
    </View>
  );
};
