import api from "./axiosInstance";


// =========================================================
// GET ALL OCCUPATIONS
// =========================================================

export const getOccupations = async () => {

  const response = await api.get("/Occupations");

  console.log(
    "GET OCCUPATIONS RESPONSE:",
    response.data
  );

  return response.data;
};


// =========================================================
// GET OCCUPATION BY ID
// =========================================================

export const getOccupationById = async (id) => {

  const response =
    await api.get(`/Occupations/${id}`);

  return response.data;
};


// =========================================================
// CREATE OCCUPATION
// =========================================================

export const createOccupation = async (occupationData) => {

  const response =
    await api.post(
      "/Occupations",
      occupationData
    );

  return response.data;
};


// =========================================================
// UPDATE OCCUPATION
// =========================================================

export const updateOccupation = async (
  id,
  occupationData
) => {

  const response =
    await api.put(
      `/Occupations/${id}`,
      occupationData
    );

  return response.data;
};


// =========================================================
// DELETE OCCUPATION
// =========================================================

export const deleteOccupation = async (id) => {

  const response =
    await api.delete(
      `/Occupations/${id}`
    );

  return response.data;
};