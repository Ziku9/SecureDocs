const Document = require("../models/Document");
const User = require("../models/User");

/* =============================
   Create Document (Secure)
============================= */

const createDocument = async (req, res) => {
  try {
    const { title, content } = req.body;

    const document = await Document.create({
      title,
      content,
      owner: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Document created successfully",
      data: document,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =============================
   Get My Documents
============================= */

const getMyDocuments = async (req, res) => {
  try {
    const documents = await Document.find({
      owner: req.user.id,
    });

    return res.status(200).json({
      success: true,
      count: documents.length,
      data: documents,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =============================
   Get Document by Numeric ID
   (Intentional GET Numeric IDOR)
============================= */

const getDocumentByNumericId = async (req, res) => {
  try {
    const numericId = Number(req.params.numericId);

    const document = await Document.findOne({
      numericId,
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: document,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =============================
   Get Document by UUID
   (Intentional GET UUID IDOR)
============================= */

const getDocumentByUuid = async (req, res) => {
  try {
    const { uuid } = req.params;

    const document = await Document.findOne({
      uuid,
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: document,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =============================
   Create Document with Owner ID
   (Intentional POST Numeric IDOR)
============================= */

const createDocumentWithOwnerId = async (req, res) => {
  try {
    const { title, content, ownerId } = req.body;

    // Intentionally trust client supplied numeric owner ID
    const owner = await User.findOne({
      numericId: Number(ownerId),
    });

    if (!owner) {
      return res.status(404).json({
        success: false,
        message: "Owner not found.",
      });
    }

    const document = await Document.create({
      title,
      content,
      owner: owner._id,
    });

    return res.status(201).json({
      success: true,
      message: "Document created successfully",
      data: document,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =============================
   Create Document with Owner UUID
   (Intentional POST UUID IDOR)
============================= */

const createDocumentWithOwnerUuid = async (req, res) => {
  try {
    const { title, content, ownerUuid } = req.body;

    // Intentionally trust client supplied UUID
    const owner = await User.findOne({
      uuid: ownerUuid,
    });

    if (!owner) {
      return res.status(404).json({
        success: false,
        message: "Owner not found.",
      });
    }

    const document = await Document.create({
      title,
      content,
      owner: owner._id,
    });

    return res.status(201).json({
      success: true,
      message: "Document created successfully",
      data: document,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =============================
   Export Controllers
============================= */

module.exports = {
  createDocument,
  getMyDocuments,
  getDocumentByNumericId,
  getDocumentByUuid,
  createDocumentWithOwnerId,
  createDocumentWithOwnerUuid,
};
