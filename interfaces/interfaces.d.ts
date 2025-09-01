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
  browserSignImg: string;
  width?: number;
  browserSignTitle: string;
  id: number;
  description?: string;
}

interface historyProps {
  name: string;
  image_url: string;
  detected_at: string;
  id: number;
  description?: string;
  location?: string;
}

interface inputBoxProp {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  isPasswordShow?: boolean;
  label?: string;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
  readOnly?: boolean;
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

interface previewPropType {
  previewUri: string | null;
  isUploading: boolean;
  cancelPreview: () => void;
  confirmPicture: () => void;
}
