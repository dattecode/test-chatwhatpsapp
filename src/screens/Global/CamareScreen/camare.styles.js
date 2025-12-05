import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
  camera: {
    flex: 1,
  },
  overlay: {
    position: "absolute",
    top: 40,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  overlayButtons: {
    flexDirection: "row",
    gap: 20,
    width: "100%",
    justifyContent: "space-between",
  },
  overlayBottom: {
    position: "absolute",
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: "flex-end",
    paddingHorizontal: 20,
  },
  overlayBottomButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "60%",
  },
});
