import axios from 'axios';
import { Platform } from 'react-native';
import { getToken } from './token';

const API_URL = "http://192.168.0.102:8000";

export const uploadResume = async (file: any) => {
  const token = await getToken();
  const formData = new FormData();

  if (Platform.OS === 'web') {
    // WEB: Use the raw file object directly
    // DocumentPicker on web returns a File object in the 'file' property
    const fileToUpload = file.file || file;
    formData.append("file", fileToUpload, file.name || "resume.pdf");
  } else {
    // MOBILE (Android/iOS): Use the URI structure
    formData.append("file", {
      uri: file.uri,
      name: file.name,
      type: file.mimeType || "application/pdf",
    } as any);
  }

  try {
    const response = await axios.post(`${API_URL}/resume/upload`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        // Note: Do NOT set Content-Type manually. 
        // Axios sets it automatically with the correct boundary for both platforms.
      },
      timeout: 15000,
    });
    return response;
  } catch (error: any) {
    console.error("Upload failed:", error);
    throw error;
  }
};