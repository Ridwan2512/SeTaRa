export enum ScreenType {
  WELCOME = "WELCOME",
  LOGIN = "LOGIN",
  REGISTER = "REGISTER",
  PHONE_LOGIN = "PHONE_LOGIN",
  OTP = "OTP",
  MAIN = "MAIN"
}

export enum TabType {
  HOME = "HOME",
  EKSPLORASI = "EKSPLORASI",
  SCAN = "SCAN",
  DISKUSI = "DISKUSI",
  PROFIL = "PROFIL"
}

export interface UserProfile {
  name: string;
  email: string;
  phoneNumber: string;
  place: string;
  dateOfBirth: string;
  avatarUrl: string;
  role: string;
}

export interface ForumPost {
  id: string;
  author: string;
  avatar: string;
  time: string;
  content: string;
  isCurrentUser?: boolean;
}

export interface ScanResult {
  objectName: string;
  category: string;
  confidence: number;
  audioText: string;
  tactileGuidance: string;
}

export interface AccessSettings {
  voiceEnabled: boolean;
  highContrast: boolean;
  fontSizeLarge: boolean;
}
