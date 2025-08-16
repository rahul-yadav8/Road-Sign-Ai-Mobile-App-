import { createContext, ReactNode, useContext } from "react";

const UserDataContext = createContext();

export const useUserData = () => {
  return useContext(UserDataContext);
};

export const UserDataProvider = ({ children }: ReactNode) => {
  return <UserDataContext.Provider value={{}}>{children}</UserDataContext.Provider>;
};
