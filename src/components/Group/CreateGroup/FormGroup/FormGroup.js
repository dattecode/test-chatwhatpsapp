import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  Pressable,
} from "react-native";
import { styles } from "./formGroup.styles";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import {
  faImages,
  faChevronRight,
  faChevronLeft,
} from "@fortawesome/free-solid-svg-icons";
import * as ImagePicker from "expo-image-picker";
import { imageFormatUri } from "../../../../utils";
import { useNavigation } from "@react-navigation/native";
import { CreateGroup } from "../../../../api";
import { useAuth } from "../../../../hooks/useAuth";

const initialAvatar =
  "https://i.pinimg.com/736x/7d/d7/49/7dd749ba968cd0f2716d988a592f461e.jpg";

export const FormGroup = (props) => {
  const { prevStep, usersIDs } = props;

  const { accessToken, user } = useAuth();

  const [avatartSelected, setAvatarSelected] = useState(initialAvatar);
  const [avatarFormat, setAvatarFormat] = useState(null);

  const [groupName, setGroupName] = useState("");

  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const navigation = useNavigation();

  const handleChangeAvatar = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    const imageUri = result.assets[0].uri;

    const imgFormat = imageFormatUri(imageUri);

    setAvatarSelected(imgFormat.uri);
    setAvatarFormat(imgFormat);
  };

  //componente validador de datos que enviara los datos del grupo
  //tambien verificara el avatar y el nombre del grupo
  //si el avatar es el mismo que el predeterminado, se mostrara un mensaje de error
  const validationHandleStep = async () => {
    setIsError(false);
    if (avatartSelected === initialAvatar || groupName === "") {
      setIsError(true);
      setErrorMessage("Por favor, completa todos los campos.");
      return false;
    }

    // aca iria el envio de los datos del grupo y el maquetado de ellos para al final dar con el nextStep

    const result = await CreateGroup(
      accessToken,
      user._id,
      usersIDs,
      groupName,
      avatarFormat
    );

    if (!result) return false;

    navigation.goBack();
  };

  //agregar un header btn para el next step con un effect que use la verificación del avatar y el nombre del grupo
  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable onPress={() => validationHandleStep()}>
          <FontAwesomeIcon icon={faChevronRight} size={30} color="#3674B5" />
        </Pressable>
      ),
      headerLeft: () => (
        <Pressable onPress={() => prevStep()}>
          <FontAwesomeIcon icon={faChevronLeft} size={30} color="#3674B5" />
        </Pressable>
      ),
    });
  }, [avatartSelected, groupName]);

  return (
    <View style={styles.container}>
      <View style={styles.avatarContainer}>
        <Text style={styles.title}>Avatar del grupo</Text>
        <TouchableOpacity
          onPress={() => {
            handleChangeAvatar();
          }}
          style={styles.avatarContainer}
        >
          <Image
            source={{ uri: avatartSelected }}
            style={isError ? [styles.avatar, styles.isError] : styles.avatar}
          />
          <View style={styles.iconAvatar}>
            <FontAwesomeIcon icon={faImages} size={24} color={"#3694B5"} />
          </View>
        </TouchableOpacity>
      </View>

      <View>
        <View style={styles.inputContainer}>
          <TextInput
            style={isError ? [styles.input, styles.isError] : styles.input}
            placeholder="Nombre del grupo"
            value={groupName}
            onChangeText={setGroupName}
            autoCapitalize="none"
            autoCorrect={false}
            maxLength={15}
          />
        </View>
      </View>
      {isError && <Text style={styles.error}>{errorMessage}</Text>}
    </View>
  );
};
