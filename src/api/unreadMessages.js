import AsyncStorage from "@react-native-async-storage/async-storage";

export const UnreadMessages = async (chatId) => {
  const response = await AsyncStorage.getItem(`${chatId}_read`);
  return Number(response);
};

export const SetTotalReadMessages = async (chatId, total) => {
  await AsyncStorage.setItem(`${chatId}_read`, JSON.stringify(total));
};
