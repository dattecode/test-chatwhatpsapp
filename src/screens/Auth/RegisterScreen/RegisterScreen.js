import { View, Text, Pressable } from "react-native";
import React from "react";
import { styles } from "./registeScreen.styles"
import { useNavigation } from "@react-navigation/native";
import { RegisterForm } from "../../../components/Auth";


export const RegisterScreen = () => {
  const navigation = useNavigation();

  
  return (
    <View style={styles.content} >
      <Text style={styles.title}>Registra tu cuenta y empieza a chatear</Text>
      {/** TODO: formulario */}
      <RegisterForm />
      
      <Pressable onPress={() => {navigation.goBack()}}>
        <Text style={styles.register}>Iniciar sesión</Text>
      </Pressable>
    </View>
  );
};
