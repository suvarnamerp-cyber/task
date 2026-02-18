import { API_ENDPOINTS } from "./baseurl";
import { callApi } from "./callApi";

// GET all companies
export const getAllCompanies = async () => {
  return await callApi(API_ENDPOINTS.GET_ALL_COMPANY, "GET");
};

// GET company by id
export const getCompanyById = async (id: number | string) => {
  return await callApi(API_ENDPOINTS.GET_COMPANY_BY_ID(id), "GET");
};

// CREATE company (JSON + Image)
export const createCompany = async (company: any, image?: File) => {
  const formData = new FormData();

  formData.append("company", JSON.stringify(company));

  if (image) {
    formData.append("image", image);
  }

  return await callApi(
    API_ENDPOINTS.CREATE_COMPANY,
    "POST",
    formData,
    true, // if your callApi handles auth
  );
};

// UPDATE company
export const updateCompany = async (
  id: number | string,
  company: any,
  image?: File,
) => {
  const formData = new FormData();
  formData.append("company", JSON.stringify(company));
  if (image) formData.append("image", image);

  return await callApi(API_ENDPOINTS.UPDATE_COMPANY(id), "PUT", formData, true);
};
