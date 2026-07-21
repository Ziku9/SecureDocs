const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const documentSchema = new mongoose.Schema(
  {
    // Numeric ID (IDOR Lab)
    numericId: {
      type: Number,
      unique: true,
    },

    // UUID (IDOR Lab)
    uuid: {
      type: String,
      unique: true,
      default: uuidv4,
    },

    // Document Title
    title: {
      type: String,
      required: true,
      trim: true,
    },

    // Document Content
    content: {
      type: String,
      required: true,
    },

    // Document Owner
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

/* =============================
   Auto Increment Numeric ID
============================= */

documentSchema.pre("save", async function () {
  // Only assign numericId when creating a new document
  if (!this.isNew) return;

  const lastDocument = await this.constructor
    .findOne()
    .sort({ numericId: -1 })
    .lean();

  this.numericId = lastDocument ? lastDocument.numericId + 1 : 1;
});

module.exports = mongoose.model("Document", documentSchema);
