import { useState, useEffect, createContext } from "react";
import {
  getAccessToken,
  getRefreshAccesToken,
  GetUser,
  removeTokens,
  refreshAccessToken,
  setAccessToken,
} from "../api";
import { hasExpiredToken } from "../utils";

export const AuthContext = createContext();

export const AuthProvider = (props) => {
  const { children } = props;

  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      const accessToken = await getAccessToken();
      const refreshToken = await getRefreshAccesToken();

      if (!accessToken || !refreshToken) {
        logout();
        setLoading(false);
        return;
      }

      if (hasExpiredToken(accessToken)) {
        if (hasExpiredToken(refreshToken)) {
          logout();
        } else {
          await relogin(refreshToken);
        }
      } else {
        await login(accessToken);
      }

      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    (async () => {
      setLoading(false);
    })();
  }, []);

  const relogin = async (refreshToken) => {
    //TODO: ....
    try {
      const response = await refreshAccessToken(refreshToken);
      await setAccessToken(response.accessToken);
      await login(response.accessToken);
    } catch (error) {
      console.error(error);
    }
  };

  const login = async (accessToken) => {
    try {
      setLoading(true);

      //TODO: Peticion HTTP server y obtener el usuario
      const response = await GetUser(accessToken);
      if (!response) {
        logout();
        setLoading(false);
        return;
      }
      setUser(response);
      setToken(accessToken);

      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const logout = async () => {
    //TODO: ....
    setUser(null);
    setToken(null);
    removeTokens();
  };

  const updateUser = async (key, value) => {
    //TODO: ....
    console.log("************updateUser************");
    setUser({ ...user, [key]: value });
  };

  const data = {
    accessToken: token,
    user,
    login,
    logout,
    updateUser,
  };

  if (loading) return null;

  return <AuthContext.Provider value={data}>{children}</AuthContext.Provider>;
};
