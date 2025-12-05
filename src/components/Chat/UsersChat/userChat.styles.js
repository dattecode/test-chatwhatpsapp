import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    margin: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    padding: 5,
    borderLeftWidth: 3,
    borderLeftColor: "#3674B5",
    backgroundColor: "white",
    shadowColor: "#000",
    borderRadius: 5,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 3,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  email: {
    color: "#3674B5",
    fontWeight: "bold",
    fontSize: 18,
    opacity: 0.7,
  },
  contentInfo:{
    flexDirection: "row",
    alignItems: "center",
    width: "80%",
    justifyContent: "space-between"
  },
  time: {
    color: "#3674B5",
    fontWeight: "bold",
    fontSize: 15,
    opacity: 0.7,
  },
  unreadMessages: {
    fontWeight: "bold",
    fontSize: 12,
    opacity: 0.7,
    backgroundColor: "#3674B590",
    textAlign: "center",
    padding: 5,
    borderRadius: 5,
  },
});
