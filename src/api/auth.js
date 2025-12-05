import { ENV } from "../utils";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const Register = async (email, password) => {
  try {
    const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.AUTH.REGISTER}`;
    const params = {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    };

    const response = await fetch(url, params);
    const result = await response.json();

    if (response.status !== 200) throw result;

    return result;
  } catch (error) {
    console.log(error);
  }
};

export const Login = async (email, password) => {
  try {
    const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.AUTH.LOGIN}`;
    const params = {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    };

    const response = await fetch(url, params);
    const result = await response.json();

    if (response.status !== 200) {
      throw new Error(`Error de autenticación de petecion: ${result.message}`);
    }

    return result;
  } catch (error) {
    throw new Error(`Error de autenticación: ${error.message}`);
  }
};

//--------------------------- TOKENS ----------------------------

export const setRefreshToken = async (token) => {
  //TODO: ....
  try {
    await AsyncStorage.setItem(ENV.JWT.REFRESH, JSON.stringify(token));
  } catch (e) {
    console.error(e);
  }
};

export const getRefreshAccesToken = async () => {
  //TODO: ....
  try {
    const jsonValue = await AsyncStorage.getItem(ENV.JWT.REFRESH);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error(error);
  }
};

export const refreshAccessToken = async (refreshToken) => {
  //TODO: ....
  try {
    const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.AUTH.REFRESH_ACCESS_TOKEN}`;
    const params = {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ refreshToken }),
    };

    const response = await fetch(url, params);
    const result = await response.json();

    if (response.status !== 200) throw result;

    return result;
  } catch (error) {
    console.error(error);
  }
};

export const setAccessToken = async (token) => {
  //TODO: ....
  try {
    await AsyncStorage.setItem(ENV.JWT.ACCESS, JSON.stringify(token));
  } catch (e) {
    console.error(e);
  }
};

export const getAccessToken = async () => {
  //TODO: ....
  try {
    const jsonValue = await AsyncStorage.getItem(ENV.JWT.ACCESS);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error(error);
  }
};

export const removeTokens = async () => {
  //TODO: ....
  try {
    await AsyncStorage.removeItem(ENV.JWT.ACCESS);
    await AsyncStorage.removeItem(ENV.JWT.REFRESH);
  } catch (e) {
    console.error(e);
  }
};
