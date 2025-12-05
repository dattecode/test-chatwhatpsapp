import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "../ChangeFirstName/ChangeFirstName.styles";
import { useNavigation } from "@react-navigation/native";
import { useAuth, InputChangeSetup } from "../../../hooks";
import { useForm } from "react-hook-form";
import { UpdateUser } from "../../../api";

export const ChangeLastNameScreen = () => {
  const { updateUser, accessToken } = useAuth();
  const { handleSubmit, control, reset } = useForm();
  const navigation = useNavigation();

  const handleSubmitLastName = async (data) => {
    if (!data) return;
    console.log(data);

    const newData = {
      lastName: data.lastName,
    };

    try {
      const response = await UpdateUser(accessToken, newData);
      updateUser("lastName", response.lastName);
    } catch (error) {
      console.log(error);
    } finally {
      reset();
      navigation.goBack();
    }
  };

  return (
    <View style={styles.content}>
      <Text style={styles.title}>ChangeLastNameScreen</Text>

      <InputChangeSetup name="lastName" control={control} text="Apellido" />

      <TouchableOpacity
        style={styles.button}
        onPress={handleSubmit(handleSubmitLastName)}
      >
        <Text style={styles.buttonText}>Guardar</Text>
      </TouchableOpacity>
    </View>
  );
};
