import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, Image } from "react-native";
import { styles } from "./ListuserStyles";
import { verificAvatar } from "../../../../utils";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faCheck, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { useNavigation } from "@react-navigation/native";

export const ListUser = (props) => {
  const { users, nextStep, setGroupIds } = props;

  const [ids, setIds] = useState([]);

  const navigation = useNavigation();

  const handleUserSelection = (userId) => {
    if (ids.includes(userId)) {
      setIds(ids.filter((id) => id !== userId));
    } else {
      setIds([...ids, userId]);
    }
  };

  const isSelected = (userId) => {
    return ids.includes(userId);
  };

  const handleNextStep = () => {
    if (ids.length > 0) {
      setGroupIds(ids);
      nextStep();
    }
  };

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          onPress={() => {
            handleNextStep();
          }}
        >
          <FontAwesomeIcon icon={faChevronRight} size={30} color="#3674B5" />
        </TouchableOpacity>
      ),
    });
  }, [ids]);

  return (
    <View style={styles.container}>
      <ScrollView>
        {users &&
          users.map((user) => (
            <TouchableOpacity
              key={user._id}
              style={
                !isSelected(user._id)
                  ? styles.userContainer
                  : [styles.userContainer, styles.userContainerSelected]
              }
              onPress={() => handleUserSelection(user?._id)}
            >
              <Image
                source={{ uri: verificAvatar(user) }}
                style={styles.avatar}
              />
              <View style={styles.info}>
                <Text style={styles.email}>{user.email}</Text>
                <View style={styles.name}>
                  {user.firstName || user.lastName ? (
                    <>
                      {user.firstName && (
                        <Text style={styles.text}>{user.firstName}</Text>
                      )}
                      {user.lastName && (
                        <Text style={styles.text}>{user.lastName}</Text>
                      )}
                    </>
                  ) : (
                    <Text>. . . . . . .</Text>
                  )}
                </View>
              </View>
              {isSelected(user._id) && (
                <View style={styles.checkIcon}>
                  <FontAwesomeIcon icon={faCheck} size={25} color="#009900" />
                </View>
              )}
            </TouchableOpacity>
          ))}
      </ScrollView>
    </View>
  );
};
