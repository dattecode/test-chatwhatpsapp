import { View, Pressable, Text, ActivityIndicator } from "react-native";
import { styles } from "./RegisterForm.styles";
import { Input } from "../../../hooks/Input";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { Register } from "../../../api";
import { useNavigation } from "@react-navigation/native";

export const RegisterForm = () => {
  const navigation = useNavigation();
  const { control, handleSubmit, reset } = useForm();

  //states
  const [isError, setIsError] = useState(false);
  const [errorMesage, setErrorMesage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const HandleRegisterForm = async (data) => {
    setIsLoading(true);
    if (!data.email || !data.password) {
      setIsError(true);
      setErrorMesage("Todos los campos son obligatorios");
      console.log(errorMesage);
      setIsLoading(false);
      return;
    }
    if (data.email.includes("@" && ".com") === false) {
      setIsError(true);
      setErrorMesage("El email debe ser válido");
      console.log(errorMesage);
      setIsLoading(false);
      return;
    }

    try {
      const response = await Register(data.email, data.password);
      navigation.goBack();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }

    reset({
      email: "",
      password: "",
    });
  };

  return (
    <View>
      <View style={styles.form}>
        <Input name="email" control={control} text={"Email"} />
        <Input name="password" control={control} text={"Contraseña"} max={30} />
      </View>
      <Pressable
        onPress={handleSubmit(HandleRegisterForm)}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator size="small" color="blue" />
        ) : (
          <Text style={styles.btn}>Registrarse</Text>
        )}
      </Pressable>
    </View>
  );
};
