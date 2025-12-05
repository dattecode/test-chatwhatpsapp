import { View, Text, Image } from "react-native";
import { useEffect, useState } from "react";
import { useAuth } from "../../../hooks";
import { useRoute } from "@react-navigation/native";
import { GetUserById } from "../../../api";
import { styles } from "./userProfileScreen.style";
import { verificAvatar } from "../../../utils";

export const UserProfileScreen = () => {
  const [user, setUser] = useState(null);

  const {
    params: { userId },
  } = useRoute();

  const { accessToken } = useAuth();

  const getInfoUser = async () => {
    const response = await GetUserById(accessToken, userId);
    setUser(response);
    try {
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getInfoUser();
  }, []);

  if (!user) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>informacion del usuario</Text>
      <Image style={styles.avatar} source={{ uri: verificAvatar(user) }} />
      <Text style={styles.subTitle}>{user.email}</Text>
      <View style={styles.nameContainer}>
        <Text style={styles.name}>{user.firstName}</Text>
        <Text style={styles.name}>{user.lastName}</Text>
      </View>
    </View>
  );
};
