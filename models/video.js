

import { Schema, model } from "mongoose";

// Annotation sub-schema:
const annotationSchema = new Schema(
  {
    type: {
      type: String,
      enum: ["circle", "arrow", "text", "drawing", "tarrow", "audio"],
      required: true,
    },
    timestamp: { type: Number, required: true },
    duration: { type: Number },
    // Circle:
    x: Number,
    y: Number,
    rx: Number,
    ry: Number,
    // Arrow/Tarrow:
    x1: Number,
    y1: Number,
    x2: Number,
    y2: Number,
    // Text:
    text: String,
    // Drawing:
    paths: [[{ x: Number, y: Number }]],
    offsetX: Number,
    offsetY: Number,
    // Audio:
    audioUrl: String, // Path to audio file
  },
  { _id: true }
);

const videoSchema = new Schema(
  {
    game: { type: Schema.Types.ObjectId, ref: "Game", required: true },
    title: { type: String },
    fileUrl: { type: String, required: true },

    date: { type: Date },
    annotations: [annotationSchema],
    clips: [{ type: Schema.Types.ObjectId, ref: "Clip" }],
    isActive: { type: Boolean, default: true },
    // NEW: Fields for voiceover clips
    isVoiceoverClip: { type: Boolean, default: false },
    originalVideo: { type: Schema.Types.ObjectId, ref: "Video", default: null },
  },
  { timestamps: true }
);
export default model("Video", videoSchema);
