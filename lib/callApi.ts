import axios from "axios";

const axiosInstance = axios.create({
  timeout: 10000, // 10 seconds
});

export const callApi = async (
  url: string,
  method: "GET" | "POST" | "PUT" | "DELETE" = "GET",
  body?: any,
  isFormData: boolean = false
) => {
  try {
    const response = await axiosInstance({
      url,
      method,
      headers: isFormData
        ? undefined
        : {
            "Content-Type": "application/json",
          },
      data: body ?? undefined,
    });

    return response.data;
  } catch (error: any) {
    console.error("API Call Failed:", error?.response || error);
    throw error?.response?.data || error;
  }
};