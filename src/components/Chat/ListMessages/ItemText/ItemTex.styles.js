import { StyleSheet } from "react-native";

export const styled = (isMe) => {
  return StyleSheet.create({
    content: {
      padding: 5,
      borderRadius: 4,
      flexDirection: "row",
      justifyContent: isMe ? "flex-end" : "flex-start",
    },
    message: {
      flex: 1,
      backgroundColor: isMe ? "#3674B5" : "white",
      maxWidth: "80%",
      marginHorizontal: 5,
      marginVertical: 3,
      padding: 4,
      textAlign: isMe ? "right" : "left",
      borderRadius: 4,
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 3,
      },
      shadowOpacity: 0.15,
      shadowRadius: 2,
      elevation: 3,
    },
    text: {
      color: isMe ? "white" : "black",
      fontSize: 15,
    },
    date: {
      textAlign: isMe ? "left" : "right",
      color: isMe ? "white" : "black",
      fontSize: 10,
    },
  });
};
