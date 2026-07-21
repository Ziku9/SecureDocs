import api from "./api";

/* =============================
   GET Numeric IDOR
============================= */

export const getDocumentById = async (id) => {
  const response = await api.get(`/documents/id/${id}`);
  return response.data;
};

/* =============================
   GET UUID IDOR
============================= */

export const getDocumentByUUID = async (uuid) => {
  const response = await api.get(`/documents/uuid/${uuid}`);
  return response.data;
};

/* =============================
   POST Numeric IDOR
============================= */

export const createDocumentWithOwnerId = async (documentData) => {
  const response = await api.post("/documents/owner", documentData);
  return response.data;
};

/* =============================
   POST UUID IDOR
============================= */

export const createDocumentWithOwnerUuid = async (documentData) => {
  const response = await api.post("/documents/owner-uuid", documentData);
  return response.data;
};
