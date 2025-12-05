import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    justifyContent: "center",
    minHeight: "45%",
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
    borderWidth: 3,
    borderColor: "#3694B5",
  },
  isError: {
    borderColor: "#e84117",
  },
  avatarContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  iconAvatar: {
    position: "absolute",
    bottom: 3,
    right: 3,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "#3694B5",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
    color: "#23486A",
  },
  inputContainer: {
    flexDirection: "row",
    alignContent: "center",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
    marginHorizontal: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#23486A",
    marginLeft: 10,
  },
  input: {
    flex: 1,
    height: 40,
    borderColor: "#3694B5",
    borderWidth: 2,
    borderRadius: 5,
    paddingHorizontal: 10,

  },
  groupName: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#23486A",
  },
  icon: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 5,
    margin: 10,
    backgroundColor: "#00990090",
    alignItems: "center",
  },
  error: {
    color: "#e84117",
    fontSize: 14,
    marginTop: 5,
    textAlign: "center",
  },
});
