import {useState, useEffect, createContext} from "react";
import useCheckAuth from "../hooks/useCheckAuth";

export const AuthContext = createContext();

    export const AuthProvider = ({children}) => {
  const { avatar, isAuthenticated } = useCheckAuth();

  return (
    <AuthContext.Provider value={{avatar, isAuthenticated}}>
      {children}
    </AuthContext.Provider>
  );
};
