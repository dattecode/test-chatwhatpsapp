import React from "react";
import { SafeAreaView } from "react-native";
import { useAuth } from "../../hooks";
import { UserInfo, Options } from "../../components/Settings";

export const SettingScreen = () => {
  const { logout, user, accessToken, updateUser } = useAuth();

  return (
    <SafeAreaView>
      <UserInfo user={user} />
      <Options
        accessToken={accessToken}
        updateUser={updateUser}
        logout={logout}
      />
    </SafeAreaView>
  );
};
