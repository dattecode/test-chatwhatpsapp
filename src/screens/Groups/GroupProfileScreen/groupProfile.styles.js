import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  title:{
    fontSize: 30,
    fontWeight: "bold",
    color: "#3674B5",
    marginVertical: 10,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginVertical: 20,
    borderColor: "#3674B5",
    borderWidth: 2,
  }, 
  description:{
    fontSize: 16,
    color: "#555",
    marginBottom: 20,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#3674B5",
    height: 70,
    padding: 10,
    borderRadius: 10,
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
    marginLeft: 5,
    fontSize: 25,
  },
  usersContainer: {
    flex: 1,
    width: "100%",
    padding: 10,
    backgroundColor: "#d4eaf7",
  },
  usersText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#3674B5",
    marginBottom: 10,
  },
});