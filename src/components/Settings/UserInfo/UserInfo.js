import { View, Text, Image } from "react-native";
import { styles } from "./UserInfo.styles";
import { verificAvatar } from "../../../utils";

export const UserInfo = (props) => {
  const { user } = props;

  const avatarUrl = verificAvatar(user);
 
  return (
    <View style={styles.content}>
      <Text>UserInfo</Text>
      <Image
        style={styles.avatar}
        resizeMode="cover"
        source={{
          uri: avatarUrl,
        }}
        onError={(error) =>
          console.log("Error al cargar la imagen:", error.nativeEvent.error)
        }
      />
      {user.email && <Text style={styles.email}>{user.email}</Text>}
      {user.firstName && <Text style={styles.name}>{user.firstName}</Text>}
      {user.lastName && <Text style={styles.name}>{user.lastName}</Text>}
    </View>
  );
};
