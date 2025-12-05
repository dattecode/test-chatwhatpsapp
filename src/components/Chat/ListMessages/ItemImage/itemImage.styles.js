import { StyleSheet } from "react-native";

export const styled = (isMe) => {
  return StyleSheet.create({
    container: {
      marginVertical: 10,
      alignItems: isMe ? "flex-end" : "flex-start",
    },
    imageContainer: {
      backgroundColor: isMe ? "#3674B5" : "white",
      maxWidth: "80%",
      marginHorizontal: 5,
      marginVertical: 3,
      padding: 4,
      borderRadius: 5,
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 3,
      },
      shadowOpacity: 0.15,
      shadowRadius: 2,
      elevation: 3,
      position: "relative",
    },
    image: {
      width: 250,
      height: 250,
      borderRadius: 5,
    },
    text: {
      color: "white",
      fontSize: 15,
      position: "absolute",
      bottom: 5,
      right: 5,
      backgroundColor: "#3674B599",
      padding: 5,
      borderRadius: 5,
    },
  });
};
