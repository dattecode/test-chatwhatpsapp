import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    borderBottomColor: "#3674B5",
    borderBottomWidth: 3,
    marginBottom: 4,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 3,
    justifyContent: "space-between",
    backgroundColor: "white",
    paddingTop: 50,
    flexDirection: "row",
    paddingHorizontal: 5,
    alignItems: "center",
  },
  content: {
    flexDirection: "row",
    alignItems: "flex-end",
    
    paddingHorizontal: 10,
    paddingVertical: 5,
    gap: 15,
  },
  user: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 15,
    justifyContent: "space-around",
  },
  name: {
    color: "#3674B5",
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 10,
    opacity: 0.7,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderColor: "#3674B5",
    borderWidth: 2,
  },
});
