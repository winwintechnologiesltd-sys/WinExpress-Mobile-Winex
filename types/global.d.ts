

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface Account {
  AccountLimit: string;
  AccountName: string;
  AccountNo: string;
  AvailableBalance: number;
  BookedBalance: number;
  ChildID: string;
  ParentID: string;
  Tier: string;
  BankName: string;
}

export interface User {
  ParentID: string;
  FirstName: string;
  LastName: string;
  MiddleName?: string;
  Email: string;
  PhoneNumber: string;
  Address: string;
  StateOfResidence: string;
  BVN: string;
  AccountStatus: number;
  DRegister: number;
  HowManyKids: number;
  LoginStatus: number;
  Photo: string
}


export interface EncryptPayload {
  LoginID: string;
  Timestamp: string;
  Nonce: string;
  DeviceID: string;
  Password: string;
  HashData: string;
}


export interface EncryptedData {
  EncryptedMessage: string;
  EncryptedKey: string;
  IV: string;
  ResponseCode: string;
  ResponseMessage: string;
}

export interface AuthState {
  user: User | null;
  accounts: Account | null;
  token: string | null;
  refreshToken: string | null;
  loading: boolean;
  error: string | null;
  otpSent: boolean;
  passwordReset: boolean;
  deviceUpdated: boolean;
  transactions: Transaction[] | null;
  transactionsLoading: boolean;
  transactionsError: string | null;
}

export interface ApiError {
  message: string;
  status?: number;
  data?: any;
}

export interface ApiErrorResponse {
  message: string;
  error?: string;
  statusCode?: number;
}

// onbording

export interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  isCompleted: boolean;
}

