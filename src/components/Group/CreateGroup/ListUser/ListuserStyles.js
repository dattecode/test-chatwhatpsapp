import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    minHeight: "100%",
    padding: 15,
  },
  userContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    gap: 10,
    marginVertical: 10,
    borderColor: "#3674B5",
    borderWidth: 1,
    padding: 5,
    borderRadius: 5,
  },
  userContainerSelected: {
    backgroundColor: "#d0e7ff",
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderColor: "#3674B5",
    borderWidth: 2,
  },
  info: {
    flex: 1,
    justifyContent: "center",
  },
  email: {
    fontSize: 20,
    color: "#3674B5",
    marginBottom: 5,
  },
  name: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
  },
  text: {
    fontSize: 16,
  },
  checkIcon: {
    borderRadius: 50,
    padding: 5,
    borderColor: "#009900",
    borderWidth: 3,
  },
});
