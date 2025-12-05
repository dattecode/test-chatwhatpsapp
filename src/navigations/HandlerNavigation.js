import React, { useEffect } from "react";
import { AuthNavigation } from "./stacks/AuthNavigation";
import AppNavigation from "./AppNavigation";
import { useAuth } from "../hooks";


export const HandlerNavigation = () => {
  const { user } = useAuth();

  return user ? <AppNavigation /> : <AuthNavigation />;
};
