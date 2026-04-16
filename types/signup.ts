
export interface SignUpCredentials {
    FirstName: string;
    MiddleName: string;
    LastName: string;
    BVN: string;
    PhoneNumber: string;
    Email: string;
    Address: string;
    Consent: string;
    HashData: string;
    Timestamp: string;
    Nonce: string;
}

export interface SignupResponse {
    ResponseCode: string;
    ResponseMessage: string;
    Data?: {
      userName: string;
      phoneNumber: string;
      firstName: string;
      lastName: string;
      middleName: string;
      bvn: string;
      channel: string;
      email: string;
      address: string;
      consent: string;
    };
}

export interface EncryptedPayload {
    FirstName: string;
    MiddleName: string;
    LastName: string;
    BVN: string;
    Channel: string;
    PhoneNumber: string;
    Email: string;
    Address: string;
    Consent: string;
    HashData: string;
    Timestamp: string;
    Nonce: string;
}


// login

export interface LoginCredentials {
    LoginID: string;
    TimeStamp: string;
    Nonce: string;
    Password: string;
    // DeviceID: string;
    HashData: string;
}

export interface LoginResponse {
    ResponseCode: string;
    ResponseMessage: string;
    Data?: {
      userName: string;
      phoneNumber: string;
      firstName: string;
      lastName: string;
      middleName: string;
      bvn: string;
      channel: string;
      email: string;
      address: string;
      consent: string;
    };
}

export interface LoginEncryptPayload {
    LoginID: string;
    Timestamp: string;
    Nonce: string;
    DeviceID: string;
    Password: string;
    HashData: string;
}