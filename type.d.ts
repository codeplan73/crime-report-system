import { TextInputProps } from "react-native";

export interface CustomInputProps {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  label: string;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
}

export interface CustomButtonProps {
  onPress?: () => void;
  title?: string;
  style?: string;
  leftIcon?: React.ReactNode;
  textStyle?: string;
  isLoading?: boolean;
  className?: string;
}

export interface FormInputProps extends TextInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
  error?: string;
  rightIcon?: {
    name: "eye" | "eye-off" | string;
    onPress: () => void;
  };
}

export interface ReportProps {
  id?: string | number;
  userId: string;
  incident_type: string[];
  date: string;
  time: string;
  medium?: string[];
  description: string;
  suspect_username: string;
  suspect_email: string;
  suspect_phone: string;
  suspect_socials: string;
  suspect_others: string;
  evidence_file: string;
  case_number: number;
  status?: string;
  reporter_name: string;
}

export interface ReportTimeline {
  id: number;
  report_id: number;
  status: string;
  created_at: string;
}

export interface ReportDetails extends ReportProps {
  report_timeline: ReportTimeline[];
}

export interface User {
  id?: string;
  first_name: string;
  last_name: string;
  user_role: string[];
  avatar_url: string;
  status?: string;
  email?: string;
}
