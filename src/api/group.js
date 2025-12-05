import { ENV } from "../utils";

export const CreateGroup = async (
  accessToken,
  creatorId,
  usersIDs,
  name,
  imageUri
) => {
  const form = new FormData();
  form.append("name", name);
  form.append("creator", creatorId);
  form.append("participants", JSON.stringify([...usersIDs, creatorId]));

  // Si estás usando FormData, necesitas subir la imagen como archivo:
  form.append("image", imageUri);

  const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.GROUP.CREATE_GROUP}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`, // SIN Content-Type
    },
    body: form,
  });
  console.log(response);

  const result = await response.json();

  if (response.status !== 200) throw result;

  return result;
};

export const GetGroups = async (accessToken) => {
  const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.GROUP.GET_ME_GROUPS}`;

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
};

export const GetTotalGroupMessages = async (accessToken, groupId) => {
  const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.GROUP.GET_TOTAL_MESSAGES}/${groupId}`;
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
};

export const ExitGroup = async (accessToken, groupId) => {
  const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.GROUP.EXIT_GROUP}/${groupId}`;

  const params = {
    method: "PATCH",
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
}

export const GetGroupbyId = async (accessToken, groupId) => {
  const url = `${ENV.API_PATH}/${ENV.ENDPOINTS.GROUP.GET_ME_GROUPS}/${groupId}`;
  const params = {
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
}