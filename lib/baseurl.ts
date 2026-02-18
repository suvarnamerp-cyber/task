// ================= COMPANY SERVER =================

export const BASE_URL = "http://192.168.1.14:9595/ControlPanel";

export const API_ENDPOINTS = {
  GET_ALL_COMPANY: `${BASE_URL}/getAllCompany`,
  CREATE_COMPANY: `${BASE_URL}/createCompany`,
  GET_COMPANY_BY_ID: (id: string | number) => `${BASE_URL}/getCompany/${id}`,
  UPDATE_COMPANY: (id: string | number) => `${BASE_URL}/updateCompany/${id}`,
};

export const IMAGE_BASE_URL = BASE_URL.replace("/ControlPanel", "");

// ================= STUDENT SERVER =================

export const STUDENT_BASE_URL = "http://192.168.1.40:8080";

export const STUDENT_ENDPOINTS = {
  HEALTH: `${STUDENT_BASE_URL}/health`,

  GET_ALL_STUDENT: `${STUDENT_BASE_URL}/user/all`,

  GET_STUDENT_BY_ID: (id: string | number) => `${STUDENT_BASE_URL}/user/${id}`,

  CREATE_STUDENT: `${STUDENT_BASE_URL}/user/create`,

  UPDATE_STUDENT: (id: string | number) => `${STUDENT_BASE_URL}/user/${id}`,

  DELETE_STUDENT: (id: string | number) => `${STUDENT_BASE_URL}/user/${id}`,
};
