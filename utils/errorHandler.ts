import { AxiosError } from 'axios';

export function extractErrorMessage(error: any): string {
  console.log("Extracting error from:", error);
  
  // If it's already a string
  if (typeof error === 'string') {
    return error;
  }
  
  // If it's an Error object
  if (error instanceof Error) {
    return error.message;
  }
  
  // If it's an AxiosError
  const axiosError = error as AxiosError;
  if (axiosError.response?.data) {
    const data = axiosError.response.data;
    
    // Handle object with exception array
    if (typeof data === 'object' && data !== null) {
      const objData = data as any;
      
      // Check for exception array
      if (objData.exception && Array.isArray(objData.exception) && objData.exception.length > 0) {
        const firstException = objData.exception[0];
        return firstException.message || JSON.stringify(firstException);
      }
      
      // Check for message property
      if (objData.message) {
        return objData.message;
      }
      
      // Otherwise stringify the object
      try {
        return JSON.stringify(objData);
      } catch {
        return "Unknown error occurred";
      }
    }
    
    // Handle string response
    if (typeof data === 'string') {
      return data;
    }
  }
  
  // Default fallback
  return error?.message || "An unknown error occurred";
}

export function logErrorDetails(error: any, context: string = "") {
  console.log(`==================== ${context} ====================`);
  console.log("Error:", error);
  
  if (error instanceof AxiosError) {
    console.log("Status:", error.response?.status);
    console.log("Headers:", error.response?.headers);
    console.log("Data:", JSON.stringify(error.response?.data, null, 2));
    console.log("Config:", JSON.stringify(error.config, null, 2));
  }
  
  console.log("Stack:", error?.stack);
  console.log("===================================================");
}