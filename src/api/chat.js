import { ENV } from "../utils";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const CreateChat = async (accessToken, participant_1, participant_2) => {
  try {
    const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.CHAT.CREATE_CHAT}`;

    const params = {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },

      body: JSON.stringify({ participant_1, participant_2 }),
    };
    const response = await fetch(url, params);
    const result = await response.json();

    if (response.status !== 200) throw result;

    return result;
  } catch (error) {
    console.log(error);
  }
};

export const GetMeChats = async (accessToken) => {
  try {
    const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.CHAT.GET_ME_CHATS}`;

    const params = {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    };

    const response = await fetch(url, params);
    const result = await response.json();

    if (response.status !== 200) throw result;

    return result;
  } catch (error) {
    console.log(error);
  }
};

export const DeleteChat = async (accessToken, chatId) => {
  try {
    const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.CHAT.DELETE_CHAT}/${chatId}`;
    const params = {
      method: "DELETE",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    };

    const response = await fetch(url, params);
    const result = await response.json();

    if (response.status !== 200) throw result;

    return result;
  } catch (error) {
    console.log(error);
  }
};

export const GetDataChat = async (accessToken, chatId) => {
  try {
    const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.CHAT.CREATE_CHAT}/${chatId}`;
    params = {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    };

    const response = await fetch(url, params);
    const result = await response.json();

    if (response.status !== 200) {
      throw result;
    }

    return result;
  } catch (error) {
    console.log(error);
  }
};

export const ActiveChat = async (chatId) => {
  try {
    await AsyncStorage.setItem(ENV.ACTIVE_CHAT_ID, chatId);
  } catch (error) {
    console.log(error);
  }
};

export const RemoveActiveChat = async () => {
  try {
    await AsyncStorage.removeItem(ENV.ACTIVE_CHAT_ID);
  } catch (error) {
    console.log(error);
  }
};

export const GetActiveChat = async () => {
  return await AsyncStorage.getItem(ENV.ACTIVE_CHAT_ID);
};
