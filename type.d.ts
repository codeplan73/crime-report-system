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
  userId: string;
  incidentTypes: string[];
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
}
