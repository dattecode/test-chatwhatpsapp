import { ENV } from "../utils";

export const LastChatMessage = async (accessToken, chatId) => {
  try {
    const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.CHAT.GET_LAST_MESSAGE}/${chatId}`;
    const params = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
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

export const GetTotalChatMessages = async (accessToken, chatId) => {
  try {
    const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.CHAT.GET_TOTAL_MESSAGES}/${chatId}`;
    const params = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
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

export const GetMeMessages = async (accessToken, chatId) => {
  const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.CHAT.GET_ME_MESSAGES}/${chatId}`;
  const params = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
  };

  const response = await fetch(url, params);
  const result = await response.json();

  if (response.status !== 200) throw result;

  return result;
};

export const SendMessage = async (accessToken, dataStructure) => {
  try {
    const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.CHAT.SEND_MESSAGES}`;
    const params = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(dataStructure),
    };

    const response = await fetch(url, params);
    const result = await response.json();

    if (response.status !== 200) throw result;

    return result;
  } catch (error) {
    console.log(error);
  }
};

export const SendMessageImage = async (accessToken, chatId, image) => {
  try {
    const formData = new FormData();
    formData.append("image", image);
    formData.append("chat_id", chatId);

    const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.CHAT.SEND_MESSAGE_IMAGE}`;
    const params = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
    };

    const response = await fetch(url, params);
    const result = await response.json();

    if (response.status !== 200) throw result;

    return result;

  } catch (error) {
    console.log(error);
  }
};
