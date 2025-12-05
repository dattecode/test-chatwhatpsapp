const SERVER_IP = "192.168.1.90:5000";

export const ENV = {
  SERVER_IP,
  BASE_PATH: `http://${SERVER_IP}`,
  API_PATH: `http://${SERVER_IP}/api`,
  SOCKET_URL: `http://${SERVER_IP}`,
  ENDPOINTS: {
    AUTH: {
      REGISTER: `auth/register`,
      LOGIN: `auth/login`,
      REFRESH_ACCESS_TOKEN: `auth/refresh`,
    },
    USER: {
      ME: `users/me`,
      GET_ALL_USERS: `users/all`,
      GET_USER_BY_ID: `users`,
      GET_USER_BY_EMAIL: `users/email`,
    },
    CHAT:{
      CREATE_CHAT: `chat`,
      GET_ME_CHATS : `chat`,
      GET_LAST_MESSAGE: `chat/message/find/last`,
      GET_TOTAL_MESSAGES: `chat/message/total`,
      DELETE_CHAT: `chat`,
      GET_ME_MESSAGES: `chat/message`,
      SEND_MESSAGES: `chat/message`,
      SEND_MESSAGE_IMAGE: `chat/message/image`
    },
    GROUP:{
      CREATE_GROUP: `group`,
      GET_ME_GROUPS: `group`,
      GET_TOTAL_MESSAGES: `group/message/total`,
      EXIT_GROUP: `group/exit`,
    }
  },
  JWT:{
    ACCESS: "access",
    REFRESH: "refresh",
  },
  ACTIVE_CHAT_ID: "active_chat_id",
};
