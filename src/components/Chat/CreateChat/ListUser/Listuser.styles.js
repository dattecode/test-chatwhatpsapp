import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  content: {
    width: "100%",
    height: "87%",
  },
  cardContent: {
    margin: 10,
    flexDirection: "row",
    padding: 5,
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomColor: "#3674B5",
    borderBottomWidth: 1,
    borderLeftColor: "#3674B5",
    borderLeftWidth: 3,
    borderRadius: 5,
    shadowColor: "#000",
    backgroundColor: "white",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 3,
  },
  avatarContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 50,
    borderColor: "#3674B5",
    borderWidth: 2,
  },
  info: {
    gap: 2,
    flexDirection: "column",
  },
  name: {
    flexDirection: "row",
    gap: 5,
    paddingLeft: 5,
  },
  email: {
    color: "#3674B5",
    fontWeight: "bold",
    fontSize: 15,
  },
  text: {
    fontSize: 15,
  },
  btn: {
    backgroundColor: "#3674B5",
    padding: 10,
    borderRadius: 5,
    margin: 5,
    marginTop: 20,
    color: "white",
    textAlign: "center",
  },
  btnText: {
    color: "white",
    textAlign: "center",
  },
});
