import { View, Text, Pressable, ActivityIndicator } from "react-native";
import { useAuth } from "../../../hooks";
import { styles } from "./LoginForm.styles";
import { Input } from "../../../hooks/Input";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { Login, setAccessToken, setRefreshToken } from "../../../api";
import { set, useForm } from "react-hook-form";

export const LoginForm = () => {
  const { login } = useAuth();

  const navigation = useNavigation();
  const { control, handleSubmit, reset } = useForm();

  //states
  const [isError, setIsError] = useState(false);
  const [errorMesage, setErrorMesage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (data) => {
    setIsLoading(true);

    if (!data.email || !data.password) {
      setIsError(true);
      setErrorMesage("Todos los campos son obligatorios");
      console.log(errorMesage);
      console.log("error message");
      
      setIsLoading(false);
      return;
    }

    data.email.split(" ").join("");

    try {
      const response = await Login(data.email, data.password);

      await login(response.accessToken);
      await setAccessToken(response.accessToken);
      await setRefreshToken(response.refresh);

      setIsLoading(false);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }

    setIsLoading(false);
  };

  return (
    <View>
      <View style={styles.form}>
        <Input name="email" control={control} text="Email" />
        <Input name="password" control={control} text="Contraseña" />
      </View>

      <Pressable onPress={handleSubmit(handleLogin)}>
        {isLoading ? (
          <ActivityIndicator color="blue" size="small" />
        ) : (
          <Text style={styles.btn}>Iniciar sesión</Text>
        )}
      </Pressable>
    </View>
  );
};
