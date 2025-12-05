import { View, Text, TouchableOpacity, Image } from "react-native";
import { styles } from "./headerGroup.styles";
import { useNavigation } from "@react-navigation/native";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faChevronLeft, faTimes } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { GetGroupbyId } from "../../../api";
import { useAuth } from "../../../hooks";
import { verificAvatarGroup, screens } from "../../../utils";

export const HeaderGroupChat = (props) => {
  const { groupId } = props;
  const { accessToken } = useAuth();

  const [groupInfo, setGroupInfo] = useState(null);
  const [avatarUrl, setAvatarUrl] = useState(null);

  const navigation = useNavigation();

  const getChatInfo = async () => {
    try {
      const response = await GetGroupbyId(accessToken, groupId);
      setGroupInfo(response);
      setAvatarUrl(verificAvatarGroup(response.image));
    } catch (error) {
      console.log("Error fetching group info:", error);
    }
  };

  const profileGroup = () => {
    navigation.navigate(screens.global.groupProfileScreen, { groupId });
  };

  useEffect(() => {
    getChatInfo();
  }, []);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => {
          navigation.goBack();
        }}
      >
        <FontAwesomeIcon icon={faChevronLeft} size={30} color="#3674B5" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.content} onPress={profileGroup}>
        <Image source={{ uri: avatarUrl }} style={styles.avatar} />
        <Text style={styles.name}>{groupInfo?.name}</Text>
      </TouchableOpacity>
      <TouchableOpacity>
        <FontAwesomeIcon icon={faTimes} size={30} color="#3674B5" />
      </TouchableOpacity>
    </View>
  );
};
