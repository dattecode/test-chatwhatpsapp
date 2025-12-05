import { ScrollView } from "react-native";
import { styles } from "./Listuser.styles";
import { UserDesc } from "./UserDesc";

export const ListUSer = ({ users }) => {
  return (
    <ScrollView style={styles.content}>
      {users && users.map((user) => <UserDesc key={user._id} userData={user} />)}
    </ScrollView>
  );
};
