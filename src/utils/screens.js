const auth = {
  authStartScreen: "AuthStartScreen",
  loginScreen: "LoginScreen",
  registerScreen: "RegisterScreen",
}

const global = {
  userProfileScreen: "UserProfileScreen",
  camareScreen: "CamareScreen",
  imageFullScreen: "ImageFullScreen",
  chatScreen: "ChatScreen",
  groupScreen: "GroupScreen",
  groupProfileScreen: "GroupProfileScreen",
  addUserGroupScreen: "AddUserGroupScreen",
  changeNameGroupScreen: "ChangeNameGroupScreen",
  sendMediaScreen: "sendMediaScreen",
};

const chats = {
  root: "ChatsRoot",
  chatScreen: "ChatsScreen",
  createChatScreen: "CreateChatScreen",
};

const groups = {
  root: "GroupsRoot",
  groupsScreen: "GroupsScreen",
  createGroupScreen: "CreateGroupScreen",
};

const settings = {
  root: "SettingsRoot",
  settingScreen: "SettingScreen",
  changeFirstNameScreen: "ChangeFirstNameScreen",
  changeLastNameScreen: "ChangeLastNameScreen",
};

export const screens = {
  auth,
  global,
  tab: {
    root: "BottomTabRoot",
    chats,
    groups,
    settings,
  },
};
