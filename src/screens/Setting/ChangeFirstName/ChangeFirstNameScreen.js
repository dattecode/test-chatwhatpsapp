import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "./ChangeFirstName.styles";
import { useForm } from "react-hook-form";
import { InputChangeSetup, useAuth } from "../../../hooks";
import { UpdateUser } from "../../../api";
import { useNavigation } from "@react-navigation/native";

export const ChangeFirstNameScreen = () => {
  const { handleSubmit, control, reset } = useForm();
  const { updateUser, accessToken } = useAuth();
  const navigation = useNavigation();

  const handleSubmitFirstName = async (data) => {
    if(!data) return
    
    const newData = {
      firstName: data.firstName,
    };

    try {
      const response = await UpdateUser(accessToken, newData);
      updateUser("firstName", response.firstName);
    } catch (error) {
      console.log(error);
    } finally {
      reset();
      navigation.goBack();
    }
  };

  return (
    <View style={styles.content}>
      <Text style={styles.title}>Cambiar el nombre del usuario</Text>
      {/** TODO: formulario */}
      <InputChangeSetup name="firstName" control={control} text="Nombre" />
      <TouchableOpacity
        style={styles.button}
        onPress={handleSubmit(handleSubmitFirstName)}
      >
        <Text style={styles.buttonText}>Guardar</Text>
      </TouchableOpacity>
    </View>
  );
};
