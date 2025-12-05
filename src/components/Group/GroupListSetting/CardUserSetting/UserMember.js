import { View, Text, Image, TouchableOpacity } from "react-native";
import { useEffect, useState } from "react";
import { GetUserById } from "../../../../api";
import { useAuth } from "../../../../hooks";
import { verificAvatar } from "../../../../utils";
import { styles } from "./cardUserSetting.styles";
import { AlertModal, LoadingScreen } from "../../../Shared";

export const UserMember = (props) => {
  const { user } = props;
  const { accessToken } = useAuth();

  const [avatarUrl, setAvatarUrl] = useState(null);
  const [userInfo, setUserInfo] = useState(null);
  const [showDelete, setShowDelete] = useState(false);

  const getUserInfo = async () => {
    try {
      const response = await GetUserById(accessToken, user);
      setUserInfo(response);
      verificAvatar(response, setAvatarUrl);
    } catch (error) {
      console.log("Error fetching user info:", error);
    }
  };

  const handleDeleteUser = async () => {
    console.log("User deleted:", userInfo);
    setShowDelete(false);
    // integrar la lógica para eliminar el usuario del grupo a traves de la API
  };

  const toggleDeleteModal = () => {
    setShowDelete(!showDelete);
  };

  useEffect(() => {
    getUserInfo();
  }, []);

  if (!userInfo) {
    return <LoadingScreen />;
  }

  return (
    <>
      {showDelete && (
        <AlertModal
          onClose={toggleDeleteModal}
          title="Cargando"
          textMessage="Cargando información del usuario"
          action={handleDeleteUser}
        />
      )}
      <TouchableOpacity style={styles.container} onLongPress={toggleDeleteModal}>
        {userInfo && (
          <>
            <Image source={{ uri: avatarUrl }} style={styles.avatar} />
            <View style={styles.infoContainer}>
              <Text style={styles.email}>{userInfo?.email}</Text>
              {userInfo?.firstName && (
                <Text style={styles.name}>{userInfo.firstName}</Text>
              )}
            </View>
          </>
        )}
      </TouchableOpacity>
    </>
  );
};
