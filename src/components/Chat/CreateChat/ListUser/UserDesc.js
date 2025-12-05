import { View, Text, TouchableOpacity, Image } from "react-native";
import { styles } from "./Listuser.styles";
import { ENV } from "../../../../utils";
import { CreateChat } from "../../../../api/chat";
import { useAuth } from "../../../../hooks/useAuth";

export const UserDesc = ({ userData }) => {
  const { user, accessToken } = useAuth();

  const avatarUrl = userData.avatar
    ? `${ENV.BASE_PATH}/${userData.avatar}`
    : "https://i.pinimg.com/736x/7d/d7/49/7dd749ba968cd0f2716d988a592f461e.jpg";

  const createChat = async () => {
    await CreateChat(accessToken, user._id, userData._id);
  };

  return (
    <View style={styles.cardContent}>
      <View style={styles.avatarContent}>
        <Image
          style={styles.avatar}
          resizeMode="cover"
          source={{
            uri: avatarUrl,
          }}
        />
        <View style={styles.info}>
          <Text style={styles.email}>{userData.email}</Text>
          <View style={styles.name}>
            {userData.firstName || userData.lastName ? (
              <>
                {userData.firstName && (
                  <Text style={styles.text}>{userData.firstName}</Text>
                )}
                {userData.lastName && (
                  <Text style={styles.text}>{userData.lastName}</Text>
                )}
              </>
            ) : (
              <Text>. . . . . . .</Text>
            )}
          </View>
        </View>
      </View>
      <TouchableOpacity onPress={createChat} style={styles.btn}>
        <Text style={styles.btnText}>Crear Chat</Text>
      </TouchableOpacity>
    </View>
  );
};
