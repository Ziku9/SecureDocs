import api from "./api";

/*
 * Get all documents owned by the currently logged-in user.
 * GET /api/documents/my
 */
export const getMyDocuments = async () => {
  const response = await api.get("/documents/my");
  return response.data;
};

/*
 * Create a new document.
 * POST /api/documents
 */
export const createDocument = async (documentData) => {
  const response = await api.post("/documents", documentData);
  return response.data;
};
