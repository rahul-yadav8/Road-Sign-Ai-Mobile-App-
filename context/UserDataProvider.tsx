import _http from "@/utils/_http";
import _httpAuth from "@/utils/_httpAuth";
import AsyncStorage from "@react-native-async-storage/async-storage";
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
  userDataHandler: () => Promise<void>;
  location: string | null;
  setLocation: Dispatch<SetStateAction<string | null>>;
  loading: boolean;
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
  const [signData, setSignData] = useState<any>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [location, setLocation] = useState<string | null>(null);
  const [loadingCount, setLoadingCount] = useState(0);
  const loading = loadingCount > 0;

  const userDataHandler = async () => {
    try {
      const token = await AsyncStorage.getItem("jwtToken");

      const res = await _httpAuth.get("/api/users/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log(res.data);
    } catch (err: any) {
      const detail: string | undefined = err?.response?.data?.detail;
      Toast.show({
        type: "error",
        text1: detail || "Failed to load user data",
        visibilityTime: 1500,
      });
    }
  };

  const fetchHistoryData = async () => {
    setLoadingCount((c) => c + 1);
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
    } finally {
      setLoadingCount((c) => c - 1);
    }
  };

  const fetchSignData = async () => {
    setLoadingCount((c) => c + 1);
    try {
      const res = await _http.get(`/sign_detection/signboards`);
      setSignData(res.data || []);
    } catch (err: any) {
      console.log("Sign data fetch error:", err?.response?.data);
      setSignData([]); // fallback to empty array
      const detail: string | undefined = err?.response?.data?.detail;
      Toast.show({
        type: "error",
        text1: detail || "Failed to load signs",
        visibilityTime: 1500,
      });
    } finally {
      setLoadingCount((c) => c - 1);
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
    const init = async () => {
      await fetchHistoryData();
      await fetchSignData();
    };
    init();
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
        loading,
        userDataHandler,
      }}
    >
      {children}
    </UserDataContext.Provider>
  );
};
