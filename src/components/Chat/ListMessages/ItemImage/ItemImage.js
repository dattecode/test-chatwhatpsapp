import { DateTime } from "luxon";
import { Image, View, Text, Pressable } from "react-native";
import { ENV, screens } from "../../../../utils";
import { useAuth } from "../../../../hooks";
import { styled } from "./itemImage.styles";
import { useNavigation } from "@react-navigation/native";

export const ItemImage = (props) => {
  const { image } = props;
  const { user } = useAuth();
  const navigation = useNavigation();

  const isMe = user._id === image.user._id;
  const styles = styled(isMe);
  const imageUrl = `${ENV.BASE_PATH}/${image.message}`;

  const OpentImage = () => {
    navigation.navigate(screens.global.imageFullScreen, { imageUrl });
  };
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Pressable onPress={OpentImage}>
          <Image source={{ uri: imageUrl }} style={styles.image} />
          <Text style={styles.text}>
            {DateTime.fromISO(image.createdAt).toFormat("HH:mm")}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};
