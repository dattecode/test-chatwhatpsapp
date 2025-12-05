import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container:{
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    gap: 10,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#3674B5",
    padding: 2,
    borderRadius: 10,
  },
  avatar:{
    width: 50,
    height: 50,
    borderRadius: 25,
    marginHorizontal: 10,
    borderWidth: 1,
    borderColor: "#3674B5"
  },
  infoContainer:{
    flex: 1,
    justifyContent: "center",
  },
  email:{
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  name:{
    fontSize: 14,
    color: "#666",
  }

});