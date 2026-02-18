import { STUDENT_ENDPOINTS } from "./baseurl";
import { callApi } from "./callApi";

// ================= HEALTH CHECK =================
export const checkHealth = async () => {
  return await callApi(STUDENT_ENDPOINTS.HEALTH, "GET");
};

// ================= GET ALL =================
export const getAllStudents = async () => {
  const response = await callApi(STUDENT_ENDPOINTS.GET_ALL_STUDENT, "GET");

  // 🔥 Map backend fields to frontend model
  return response.map((student: any) => ({
    id: student.studentId,
    name: student.studentName,
    studentClass: student.studentClass,
  }));
};

// ================= GET BY ID =================
export const getStudentById = async (id: string | number) => {
  return await callApi(STUDENT_ENDPOINTS.GET_STUDENT_BY_ID(id), "GET");
};

// ================= CREATE =================
export const createStudent = async (student: any) => {
  const dto = {
    studentName: student.name,
    studentClass: student.studentClass || "10th Grade",
  };

  const formData = new FormData();

  // MUST match @RequestPart("data")
  formData.append("data", JSON.stringify(dto));

  if (student.image) {
    formData.append("image", student.image);
  }

  return await callApi(
    STUDENT_ENDPOINTS.CREATE_STUDENT,
    "POST",
    formData,
    true, // 👈 this is key
  );
};

// ================= UPDATE =================
export const updateStudent = async (id: string | number, student: any) => {
  const dto = {
    studentName: student.name,
    studentClass: student.studentClass || "10th Grade",
  };

  const formData = new FormData();
  formData.append("data", JSON.stringify(dto));

  if (student.image) {
    formData.append("image", student.image);
  }

  return await callApi(
    STUDENT_ENDPOINTS.UPDATE_STUDENT(id),
    "PUT",
    formData,
    true,
  );
};

// ================= DELETE =================
export const deleteStudent = async (id: string | number) => {
  return await callApi(STUDENT_ENDPOINTS.DELETE_STUDENT(id), "DELETE");
};
