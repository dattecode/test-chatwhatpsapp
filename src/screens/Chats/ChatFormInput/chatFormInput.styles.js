import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "white",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 3,
    padding: 10,
    gap: 10,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#3674B5",
    borderRadius: 5,
    padding: 10,
    flex: 1,
  },
});
