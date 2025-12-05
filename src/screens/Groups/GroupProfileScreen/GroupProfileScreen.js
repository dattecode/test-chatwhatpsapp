import { View, Text, Image, TouchableOpacity } from "react-native";
import { useRoute } from "@react-navigation/native";
import { GetGroupbyId } from "../../../api";
import { useAuth } from "../../../hooks";
import { useEffect, useState } from "react";
import { styles } from "./groupProfile.styles";
import { verificAvatarGroup } from "../../../utils";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faUserPlus } from "@fortawesome/free-solid-svg-icons";
import { CardUserSetting } from "../../../components/Group/GroupListSetting/CardUserSetting/CardUserSetting";

export const GroupProfileScreen = () => {
  const { groupId } = useRoute().params;
  const { accessToken } = useAuth();

  const [groupInfo, setGroupInfo] = useState(null);
  const [avatarUrl, setAvatarUrl] = useState(null);

  const [addUsers, setAddUsers] = useState(false);

  const changeAddUsers = () => {
    setAddUsers(!addUsers);
  };
  const getGroupInfo = async () => {
    try {
      const response = await GetGroupbyId(accessToken, groupId);
      setGroupInfo(response);
      verificAvatarGroup(response.image, setAvatarUrl);
    } catch (error) {
      console.log("Error fetching group info:", error);
    }
  };

  useEffect(() => {
    getGroupInfo();
  }, [groupId]);

  return (
    <View style={styles.container}>
      {groupInfo && (
        <>
          <Text style={styles.title}>{groupInfo.name}</Text>
          <Image source={{ uri: avatarUrl }} style={styles.avatar} />
          <Text style={styles.description}>
            {groupInfo.participants.length} Miembros
          </Text>
          <TouchableOpacity style={styles.button} onPress={changeAddUsers}>
            <Text style={styles.btnText}>AGREGAR USUARIO</Text>
            <FontAwesomeIcon icon={faUserPlus} size={80} color="#fff" />
          </TouchableOpacity>
        </>
      )}
      <View style={styles.usersContainer}>
        {addUsers ? (
          <Text style={styles.addUsersText}>
            Aquí iría el formulario para agregar usuarios
          </Text>
        ) : (
          <>
            <Text style={styles.usersText}>Miembros</Text>
            <CardUserSetting users={groupInfo?.participants || []} />
          </>
        )}
      </View>
    </View>
  );
};
