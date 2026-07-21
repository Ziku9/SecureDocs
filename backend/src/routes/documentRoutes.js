const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createDocument,
  createDocumentWithOwnerId,
  createDocumentWithOwnerUuid,
  getMyDocuments,
  getDocumentByNumericId,
  getDocumentByUuid,
} = require("../controllers/documentController");
console.log("authMiddleware:", typeof authMiddleware);

console.log("createDocument:", typeof createDocument);
console.log("createDocumentWithOwnerId:", typeof createDocumentWithOwnerId);
console.log("createDocumentWithOwnerUuid:", typeof createDocumentWithOwnerUuid);
console.log("getMyDocuments:", typeof getMyDocuments);
console.log("getDocumentByNumericId:", typeof getDocumentByNumericId);
console.log("getDocumentByUuid:", typeof getDocumentByUuid);
/* =============================
   Document Routes
============================= */

// Create Document (Secure)
router.post("/", authMiddleware, createDocument);

// Create Document with Client-Supplied Owner ID
// (Intentional POST Numeric IDOR Lab)
router.post("/owner", authMiddleware, createDocumentWithOwnerId);

// Create Document with Client-Supplied Owner UUID
// (Intentional POST UUID IDOR Lab)
router.post(
  "/owner-uuid",
  authMiddleware,
  createDocumentWithOwnerUuid
);

// Get My Documents
router.get("/my", authMiddleware, getMyDocuments);

// GET Document by Numeric ID
// (Intentional GET Numeric IDOR Lab)
router.get("/id/:numericId", authMiddleware, getDocumentByNumericId);

// GET Document by UUID
// (Intentional GET UUID IDOR Lab)
router.get("/uuid/:uuid", authMiddleware, getDocumentByUuid);

module.exports = router;
