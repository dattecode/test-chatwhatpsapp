import {  ScrollView } from "react-native";
import { styles } from "./cardUserSetting.styles";
import { UserMember } from "./UserMember";


export const CardUserSetting = (props) => {
  const { users } = props;

  return (
    <ScrollView>
      {users &&
        users.map((user, index) => <UserMember key={index} user={user} />)}
    </ScrollView>
  );
};
