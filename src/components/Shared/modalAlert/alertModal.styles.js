import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  content: {
    backgroundColor: 'white',
    borderRadius: 8,
    margin: 10,
    width: '80%',
    gap: 12
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 70,
    margin: 10
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3674B5',
    opacity: 0.7
  },
  btn: {
    borderRadius: 5,
    color: "white",
    textAlign: "center",
    padding: 3,
    paddingHorizontal: 10,
    borderWidth: 3,
    borderColor: '#FF5733'
  },
  textClose: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF5733',
    opacity: 0.7,
  },
  text: {
    margin: 10,
    fontSize: 15,
    fontWeight: 'bold',
    color: '#3674B5',
    opacity: 0.7
  },
  btnContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#3674B5',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    gap: 30
  },
  textCancel: {
    fontSize: 15,
    fontWeight: 'bold',
    color: 'white',
    opacity: 0.7
  },
  btnConfirm: {
    backgroundColor: "#FF5733",
    borderRadius: 5,
    color: "white",
    textAlign: "center",
    padding: 10,
    paddingHorizontal: 10,
  },
  textConfirm: {
    fontSize: 15,
    fontWeight: 'bold',
    color: 'white',
    opacity: 0.7
  }
});
