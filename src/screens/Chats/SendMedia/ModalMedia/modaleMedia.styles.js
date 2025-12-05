import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    gap: 25
  },
  btnCont: {
     width: "100%", 
    height: "20%",
    backgroundColor: "#3674B5",
    justifyContent: "space-between",
    overflow: "hidden", 
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 5,
    borderColor: "#3674B5",
    gap: 10
  },
  text: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
  },
});
