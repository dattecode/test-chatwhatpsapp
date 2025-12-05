import { View, Text } from "react-native";
import { HeaderGroupChat } from "../../components/Navigation";
import { useRoute } from "@react-navigation/native";

export const GroupScreen = () => {
  const {
    params: { groupId },
  } = useRoute();

  return (
    <>
      <HeaderGroupChat groupId={groupId} />
      <View>
        <Text>GroupScreen</Text>
      </View>
    </>
  );
};
