import { User, UserProfile } from "@/interfaces/interfaces";
import _http from "@/utils/_http";
import _httpAuth from "@/utils/_httpAuth";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import Toast from "react-native-toast-message";
interface UserDataContextType {
  historyData: any;
  signData: any;
  isUploading: boolean;
  startUpload: () => void;
  finishUpload: () => void;
  fetchHistoryData: () => Promise<void>;
  fetchSignData: () => Promise<void>;
  loading: boolean;
  userDetails: User | null;
  fetchProfileData: () => void;
  getuserDetails: () => void;
  responseData: UserProfile | null;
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
  const [loadingCount, setLoadingCount] = useState(0);
  const loading = loadingCount > 0;
  const [userDetails, setUserDetails] = useState<User | null>(null);
  const [responseData, setResponseData] = useState<UserProfile | null>(null);

  // fetch profile data with me api

  const fetchProfileData = async () => {
    try {
      const response = await _httpAuth.get(`/api/user/me`);
      const responseData = response.data;
      setResponseData(responseData);
    } catch (err: any) {
      console.log(err);
      const detail: string | undefined = err?.response?.data?.detail;
      if (err.message === "Network Error" || !err.response) {
        Toast.show({
          type: "error",
          text1: "No Internet Connection",
          text2: "Please check your connection and try again.",
          visibilityTime: 2000,
        });
      } else {
        Toast.show({
          type: "error",
          text1: detail || "Something Went Wrong",
          visibilityTime: 2000,
        });
      }
    }
  };

  // to get the profile details
  const getuserDetails = async () => {
    try {
      const res = await _httpAuth.get(`/api/user/self-permissions`);
      setUserDetails(res?.data?.user);
    } catch (err: any) {
      console.log(err);
      const detail: string | undefined = err?.response?.data?.detail;
      if (err.message === "Network Error" || !err.response) {
        Toast.show({
          type: "error",
          text1: "No Internet Connection",
          text2: "Please check your connection and try again.",
          visibilityTime: 2000,
        });
      } else {
        Toast.show({
          type: "error",
          text1: detail || "Something Went Wrong",
          visibilityTime: 2000,
        });
      }
    }
  };

  // to get the history of images which recently uploaded
  const fetchHistoryData = async () => {
    setLoadingCount((c) => c + 1);
    try {
      const res = await _http.get(`/sign_detection/signboard/history`);
      setHistoryData(res.data);
    } catch (err: any) {
      console.log(err);
      const detail: string | undefined = err?.response?.data?.detail;
      if (err.message === "Network Error" || !err.response) {
        Toast.show({
          type: "error",
          text1: "No Internet Connection",
          text2: "Please check your connection and try again.",
          visibilityTime: 2000,
        });
      } else {
        Toast.show({
          type: "error",
          text1: detail || "Something Went Wrong",
          visibilityTime: 2000,
        });
      }
    } finally {
      setLoadingCount((c) => c - 1);
    }
  };

  // to get the browse data
  const fetchSignData = async () => {
    setLoadingCount((c) => c + 1);
    try {
      const res = await _http.get(`/sign_detection/signboards`);
      setSignData(res.data || []);
    } catch (err: any) {
      console.log("Sign data fetch error:", err?.response?.data);
      setSignData([]); // fallback to empty array
      const detail: string | undefined = err?.response?.data?.detail;
      if (err.message === "Network Error" || !err.response) {
        Toast.show({
          type: "error",
          text1: "No Internet Connection",
          text2: "Please check your connection and try again.",
          visibilityTime: 2000,
        });
      } else {
        Toast.show({
          type: "error",
          text1: detail || "Something Went Wrong",
          visibilityTime: 2000,
        });
      }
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
      await getuserDetails();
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
        loading,
        userDetails,
        fetchProfileData,
        getuserDetails,
        responseData,
      }}
    >
      {children}
    </UserDataContext.Provider>
  );
};
