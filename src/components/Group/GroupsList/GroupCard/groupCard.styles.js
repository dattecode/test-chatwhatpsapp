import { StyleSheet } from "react-native";


export const styles = StyleSheet.create({
  container:{
    padding: 10,
    marginVertical: 10,
    marginHorizontal: 10,
    borderRadius: 8,
    backgroundColor: '#f8f8f8',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderLeftWidth: 5,
    borderLeftColor: '#3674B5',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  imageContainer:{
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderColor: '#3674B5',
    borderWidth: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3674B5',
  },
  lastMessage: {
    fontSize: 14,
    color: '#666',
  },
  lastMessageDate: {
    fontSize: 15,
    color: '#999',
    marginBottom: 5,
  },
  unreadMessagesContainer: {
    backgroundColor: '#3674B5',
    borderRadius: 12,
    alignItems: 'center',
    padding: 5,
  },
  unreadMessagesText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
})