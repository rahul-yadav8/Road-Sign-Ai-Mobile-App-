import _http from "@/utils/_http";
import { createContext, Dispatch, ReactNode, SetStateAction, useContext, useEffect, useState } from "react";
import Toast from "react-native-toast-message";
interface UserDataContextType {
  historyData: any;
  signData: any;
  isUploading: boolean;
  startUpload: () => void;
  finishUpload: () => void;
  fetchHistoryData: () => Promise<void>;
  fetchSignData: () => Promise<void>;
  location: string | null;
  setLocation: Dispatch<SetStateAction<string | null>>;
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
  const [isUploading, setIsUploading] = useState(false);
  const [location, setLocation] = useState<string | null>(null);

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

  const startUpload = () => setIsUploading(true);
  const finishUpload = () => setIsUploading(false);

  useEffect(() => {
    if (!isUploading) {
      fetchHistoryData();
    }
  }, [isUploading]);

  useEffect(() => {
    fetchHistoryData();
    fetchSignData();
  }, []);

  return (
    <UserDataContext.Provider
      value={{
        historyData,
        signData,
        isUploading,
        startUpload,
        finishUpload,
        fetchHistoryData,
        fetchSignData,
        location,
        setLocation,
      }}
    >
      {children}
    </UserDataContext.Provider>
  );
};
