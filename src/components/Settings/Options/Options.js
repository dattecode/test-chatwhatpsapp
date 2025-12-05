import { View, Text, TouchableOpacity } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { styles } from "./Options.styles";
import { imageFormatUri, screens } from "../../../utils";
import { UpdateUser } from "../../../api/user";
import { useNavigation } from "@react-navigation/native";

export const Options = (props) => {
  const { accessToken, updateUser, logout } = props;
  const navigation = useNavigation();

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      const file = imageFormatUri(result.assets[0].uri);
      updateUserData({ avatar: file });
    }
  };

  const updateUserData = async (userData) => {
    try {
      const response = await UpdateUser(accessToken, userData);
      updateUser("avatar", response.avatar);
    } catch (error) {
      console.log(error);
    }
  };

  const goChangeFirstName = () => {
    navigation.navigate(screens.tab.settings.changeFirstNameScreen);
  };

  const goChangeLastName = () => {
    navigation.navigate(screens.tab.settings.changeLastNameScreen);
  };

  return (
    <View style={styles.content}>
      <Text style={styles.title}>Opciones</Text>

      <TouchableOpacity onPress={() => pickImage()} style={styles.changeItem}>
        <Text style={styles.changeItemText}>Cambiar Foto de Perfil</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.changeItem}
        onPress={() => goChangeFirstName()}
      >
        <Text style={styles.changeItemText}>Cambiar Nombre</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.changeItem}
        onPress={() => goChangeLastName()}
      >
        <Text style={styles.changeItemText}>Cambiar Apellido</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logout} onPress={() => logout()}>
        <Text style={styles.logoutText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </View>
  );
};
