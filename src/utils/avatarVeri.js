import { ENV } from "./contants";

export const verificAvatar = (userData, setStateAvatart) => {
  const avatarUrl = userData.avatar
    ? `${ENV.BASE_PATH}/${userData.avatar}`
    : "https://i.pinimg.com/736x/7d/d7/49/7dd749ba968cd0f2716d988a592f461e.jpg";

  if (setStateAvatart) {
    setStateAvatart(avatarUrl);
  }

  return avatarUrl;
};

export const verificAvatarGroup = (avatar, setStateAvatart) => {
  const avatarUrl = avatar
    ? `${ENV.BASE_PATH}/${avatar}`
    : "https://i.pinimg.com/736x/7d/d7/49/7dd749ba968cd0f2716d988a592f461e.jpg";

  if (setStateAvatart) {
    setStateAvatart(avatarUrl);
  }

  return avatarUrl;
};
