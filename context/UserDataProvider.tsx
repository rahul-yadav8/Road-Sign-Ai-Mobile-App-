import _http from "@/utils/_http";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import Toast from "react-native-toast-message";
interface UserDataContextType {
  historyData: any; // replace `any` with your actual API response type
  signData: any; // replace `any` with your actual API response type
}

interface UserDataProviderProps {
  children: ReactNode;
}

const UserDataContext = createContext<UserDataContextType>({} as UserDataContextType);

export const useUserData = () => {
  return useContext(UserDataContext);
};

export const UserDataProvider = ({ children }: UserDataProviderProps) => {
  const [historyData, setHistoryData] = useState<any>(null);
  const [signData, setSignData] = useState<any>(null);

  const fetchHistoryData = async () => {
    try {
      const res = await _http.get(`/sign_detection/signboard/history`);
      setHistoryData(res.data);
    } catch (err: any) {
      console.log(err);
      const detail: string | undefined = err?.response?.data?.detail;
      Toast.show({
        type: "error",
        text1: detail,

        visibilityTime: 1500,
      });
    }
  };

  const fetchSignData = async () => {
    try {
      const res = await _http.get(`/sign_detection/signboards`);
      console.log("Sign Data:", res.data);
      setSignData(res.data);
    } catch (err: any) {
      console.log(err);
      const detail: string | undefined = err?.response?.data?.detail;
      Toast.show({
        type: "error",
        text1: detail,
        visibilityTime: 1500,
      });
    }
  };

  useEffect(() => {
    fetchHistoryData();
    fetchSignData();
  }, []);

  return <UserDataContext.Provider value={{ historyData, signData }}>{children}</UserDataContext.Provider>;
};
