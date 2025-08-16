import { ImageSourcePropType } from "react-native";

interface RecentActivity {
  recentActivityImg: ImageSourcePropType;
  recentActivityCount: number;
  recentActivityTitle: string;
}

interface SearchBarProp {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
}

interface logoutProp {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
}

interface BrowserSignCardProps {
  browserSignImg: ImageSourcePropType;
  width?: number;
  browserSignTitle: string;
  id: number;
}

interface historyProps {
  historySignTitle: string;
  historySignImg: ImageSourcePropType;
  time: string;
  location: string;
  id: number;
}

interface inputBoxProp {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  isPasswordShow?: boolean;
  label?: string;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
}

interface phoneInputProp {
  countryCode: string;
  value: string;
  onChangeText: (text: string) => void;
}

interface CustomButtonProp {
  title: string;
  onPress?: () => void;
  isLoading?: boolean;
}
