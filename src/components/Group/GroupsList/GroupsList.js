import { ScrollView } from "react-native";
import { useEffect, useState, useCallback } from "react";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useAuth } from "../../../hooks/useAuth";
import { GetGroups } from "../../../api";
import { GroupCard } from "./GroupCard";

export const GroupsList = () => {
  const { accessToken } = useAuth();

  const [groups, setGroups] = useState([]);
  const [groupsResult, setGroupsResult] = useState(null);
  const [onReload, setOnReload] = useState(false);

  const reload = () => {
    setOnReload(!onReload);
  };

  const getGroups = async () => {
    try {
      const response = await GetGroups(accessToken);
      const result = response.sort((a, b) => {
        return new Date(b.createdAt) - new Date(a.createdAt);
      });
      setGroups(result);
      setGroupsResult(result);
      console.log("Groups fetched successfully:", result);
    } catch (error) {
      throw error;
    }
  };
  const upToChat = (chatId) => {
    const data = groups;
    const formIndex = data.map((item) => item._id).indexOf(chatId);
    const toIndex = 0;

    const element = data.splice(formIndex, 1)[0];
    data.splice(toIndex, 0, element);
    setGroups([...data]);
    setGroupsResult([...data]);
  };

  useFocusEffect(
    useCallback(() => {
      getGroups();
    }, [onReload])
  );

  return (
    <ScrollView>
      {groups &&
        groups.map((group) => (
          <GroupCard
            key={group._id}
            group={group}
            upToChat={upToChat}
            reload={reload}
          />
        ))}
    </ScrollView>
  );
};
