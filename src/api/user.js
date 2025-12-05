import { ENV } from "../utils";

export const GetUser = async (accessToken) => {
  try {
    const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.USER.ME}`;
    const params = {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    };

    const response = await fetch(url, params);
    const result = await response.json();

    if (response.status !== 200) throw result;

    return result;
  } catch (error) {
    throw error;
  }
};

export const UpdateUser = async (accessToken, userData) => {
  try {
    const data = userData;

    const formData = new FormData();

    Object.keys(data).forEach((key) => {
      formData.append(key, data[key]);
    });

    const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.USER.ME}`;

    const params = {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
    };
    const response = await fetch(url, params);
    const result = await response.json();

    if (response.status !== 200) throw result;

    return result;
  } catch (error) {
    throw error;
  }
};

export const GetAll = async (accessToken) => {
  try {
    const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.USER.GET_ALL_USERS}`;

    const params = {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    };

    const response = await fetch(url, params);
    const result = await response.json();

    if (response.status !== 200) throw result;

    return result;
  } catch (error) {
    throw error;
  }
};

export const GetUserById = async (accessToken, userId) => {
  try {
    const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.USER.GET_USER_BY_ID}/${userId}`;
    const params = {
      method:"GET",
      headers: {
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
