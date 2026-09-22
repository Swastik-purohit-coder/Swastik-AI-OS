const mongoose = require("mongoose");

const projectKnowledgeSchema = new mongoose.Schema(
  {
    repositoryName: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    githubUrl: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: "",
    },
    language: {
      type: String,
      default: "",
    },
    topics: {
      type: [String],
      default: [],
    },
    aliases: {
      type: [String],
      default: [],
    },
    keywords: {
      type: [String],
      default: [],
    },
    technologies: {
      type: [String],
      default: [],
    },
    features: {
      type: [String],
      default: [],
    },
    frontend: {
      technologies: { type: [String], default: [] },
      structure: { type: [String], default: [] },
    },
    backend: {
      technologies: { type: [String], default: [] },
      structure: { type: [String], default: [] },
      routes: { type: [String], default: [] },
      controllers: { type: [String], default: [] },
      services: { type: [String], default: [] },
    },
    database: {
      technologies: { type: [String], default: [] },
      models: { type: [String], default: [] },
    },
    authentication: {
      type: [String],
      default: [],
    },
    apis: {
      type: [String],
      default: [],
    },
    realtime: {
      type: [String],
      default: [],
    },
    ai: {
      type: [String],
      default: [],
    },
    deployment: {
      type: [String],
      default: [],
    },
    architecture: {
      type: [String],
      default: [],
    },
    readmeSummary: {
      type: String,
      default: "",
    },
    sourceSummary: {
      type: String,
      default: "",
    },
    relevantFiles: {
      type: [String],
      default: [],
    },
    lastSyncedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("ProjectKnowledge", projectKnowledgeSchema);
