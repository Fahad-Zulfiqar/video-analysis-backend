

import { Schema, model } from "mongoose";
const seasonSchema = new Schema(
  {
    name: { type: String, required: true, unique: true }, // e.g., '2026-2027 Season'
    // Optionally, years or start/end date
  },
  { timestamps: true }
);
export default model("Season", seasonSchema);
