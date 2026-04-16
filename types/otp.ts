export interface SendOtpPayload {
  PhoneNumber: string;
  Timestamp: string;
  Nonce: string;
  HashData: string;
}

export interface SendOtpResponse {
  ResponseCode: string;
  ResponseMessage: string;
}

export interface    SendOtpEncryptedPayload {
    PhoneNumber: string;
    Timestamp: string;
    Nonce: string;
    HashData: string;
}

// Verift Otp

export interface SendOtpRequest {
  otp: string;
  phone: string;
  //deviceId: string;
  type: "200" | "300" | "400"; 
}