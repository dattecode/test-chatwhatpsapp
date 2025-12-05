import { View, Text } from "react-native";
import { useAuth } from "../../../../hooks";
import { styled } from "./ItemTex.styles";
import { DateTime } from "luxon";

export const ItemText = (props) => {
  const { message } = props;
  const { user } = useAuth();
  const isMe = user._id === message.senderId;
  const styles = styled(!isMe);

  return (
    <View style={styles.content}>
      <View style={styles.message}>
        <Text style={styles.text}>{message.message}</Text>
        <Text style={styles.date}>
          {DateTime.fromISO(message.createdAt).toFormat("HH:mm")}
        </Text>
      </View>
    </View>
  );
};
