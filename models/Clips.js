

import { Schema, model } from "mongoose";

const clipSchema = new Schema(
  {
    videoId: {
      type: Schema.Types.ObjectId,
      ref: "Video",
      required: true,
    },
    // NEW: For voiceover linking
    voiceoverVideoId: {
      type: Schema.Types.ObjectId,
      ref: "Video",
      default: null,
    },
    clipNumber: {
      type: Number,
      required: true,
    },
    startTime: {
      type: Number,
      required: true,
    },
    endTime: {
      type: Number,
      required: true,
    },
    duration: {
      type: Number,
    },
    fileUrl: { type: String }, // NEW: Can hold voiceover file for quick access
    thumbnailUrl: { type: String },
    isVoiceover: { type: Boolean, default: false },
    sourceVideo: { type: Schema.Types.ObjectId, ref: "Video" },
    recordedAt: { type: Date, default: Date.now },
    overlayEvents: [
      {
        tool: {
          type: String,
          enum: ["circle", "arrow", "tarrow", "text", "drawing"],
        },
        payload: Schema.Types.Mixed,
        happenedAt: { type: Number },
      },
    ],
    quarter: {
      type: String,
      enum: ["Q1", "Q2", "Q3", "Q4", "OT", ""],
      default: "",
    },
    ODK: {
      type: String,
      enum: ["O", "D", "K", ""],
      default: "",
    },
    possession: {
      type: String,
      enum: ["Home", "Away", "None", ""],
      default: "",
    },
    hash: {
      type: String,
      enum: ["L", "LM", "M", "RM", "R", ""],
      default: "",
    },
    down: { type: String, default: "" },
    distance: { type: String, default: "" },
    startYardline: { type: String, default: "" },
    endYardline: { type: String, default: "" },
    gainloss: { type: String, default: "" },
    touchdown: {
      type: String,
      enum: ["Yes", "No", ""],
      default: "",
    },
    twoPointSuccess: {
      type: String,
      enum: ["Yes", "No", ""],
      default: "",
    },
    turnover: {
      type: String,
      enum: ["No", "Interception", "Fumble", ""],
      default: "",
    },
    dPersonnel: { type: String, default: "" },
    formation: { type: String, default: "" },
    PlayName: { type: String, default: "" },
    motionDir: {
      type: String,
      enum: ["Left", "Right", ""],
      default: "",
    },
    playDirection: {
      type: String,
      enum: ["Left", "Middle", "Right", ""],
      default: "",
    },
    playType: {
      type: String,
      enum: ["Run", "Pass", ""],
      default: "",
    },
    passComplete: {
      type: String,
      enum: ["Yes", "No", ""],
      default: "",
    },
    passDropped: {
      type: String,
      enum: ["Yes", "No", ""],
      default: "",
    },
    receiverNumber: { type: String, default: "" },
    passerNumber: { type: String, default: "" },
    yac: { type: String, default: "" },
    runHole: { type: String, default: "" },
    runnerNumber: { type: String, default: "" },
    oPenalty: { type: String, default: "" },
    PenaltyYards: { type: String, default: "" },
    coverage: { type: String, default: "" },
    dFront: { type: String, default: "" },
    stStunt: { type: String, default: "" },
    blitz: { type: String, default: "" },
    sack: {
      type: String,
      enum: ["Yes", "No", ""],
      default: "",
    },
    safety: {
      type: String,
      enum: ["Yes", "No", ""],
      default: "",
    },
    sackByNumber: { type: String, default: "" },
    toReturnYards: { type: String, default: "" },
    toByNumber: { type: String, default: "" },
    tackler1Number: { type: String, default: "" },
    tackler2Number: { type: String, default: "" },
    dPenalty: { type: String, default: "" },
    PlayType: {
      type: String,
      enum: ["FG", "P", "KO", ""],
      default: "",
    },
    fgMade: {
      type: String,
      enum: ["Yes", "No", ""],
      default: "",
    },
    kickDistance: { type: String, default: "" },
    returnYards: { type: String, default: "" },
    returnerNumber: { type: String, default: "" },
    blocked: {
      type: String,
      enum: ["Yes", "No", ""],
      default: "",
    },
    blockerNumber: { type: String, default: "" },
    onsideKick: {
      type: String,
      enum: ["Yes", "No", ""],
      default: "",
    },
    touchback: {
      type: String,
      enum: ["Yes", "No", ""],
      default: "",
    },
    fairCatch: {
      type: String,
      enum: ["Yes", "No", ""],
      default: "",
    },
    isActive: { type: Boolean, default: true },
    version: { type: Number, default: 1 },
    editHistory: [
      {
        editedBy: { type: Schema.Types.ObjectId, ref: "User" },
        editedAt: { type: Date, default: Date.now },
        changes: { type: Schema.Types.Mixed },
        reason: { type: String },
        version: { type: Number },
      },
    ],
  },
  { timestamps: true }
);

clipSchema.pre("save", function (next) {
  if (this.startTime !== undefined && this.endTime !== undefined) {
    this.duration = this.endTime - this.startTime;
  }
  next();
});

export default model("Clip", clipSchema);
