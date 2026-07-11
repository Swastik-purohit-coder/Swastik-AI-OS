const mongoose = require("mongoose");

const chatCacheSchema = new mongoose.Schema(
  {
    normalizedQuestion: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    originalQuestion: {
      type: String,
      required: true,
    },

    answer: {
      type: String,
      required: true,
    },

    usageCount: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "ChatCache",
  chatCacheSchema
);