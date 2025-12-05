import React from "react";
import { SafeAreaView, View, Text, Image, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { screens } from "../../../utils";
import { styles } from "./authStartScreen.styles";
import { assets } from "../../../assets";

export const AuthStartScreen = () => {
  const navigation = useNavigation();

  const goToLogin = () => {
    navigation.navigate(screens.auth.loginScreen);
  };
  return (
    <SafeAreaView style={styles.content}>
      <Image style={styles.image} source={assets.image.jpg.auth01} />
      <View>
        <Text style={styles.title}>Bienvenido a Chat Message</Text>
        <Text style={styles.description}>
          Gracias por su preferencia y apoyo a este proyecto
        </Text>
        <Text style={styles.description}>
          Acepte los términos y condiciones para continuar con la autenticación
        </Text>
        <Pressable onPress={goToLogin}>
          <Text style={styles.btn}>aceptar y continuar</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};
