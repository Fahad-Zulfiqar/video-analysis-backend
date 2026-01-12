

import { Schema, model } from "mongoose";
const gameSchema = new Schema(
  {
    opponent: { type: String, required: true },
    location: {
      type: String,
      enum: ["Neutral", "Home", "Away"],
      required: true,
    },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    season: { type: Schema.Types.ObjectId, ref: "Season", required: true },
    seasonName: { type: String },
    eventInfo: { type: String },
    folder: { type: String }, // e.g., "Music/Exchanged Game"
    videos: [{ type: Schema.Types.ObjectId, ref: "Video" }],
  },
  { timestamps: true }
);
export default model("Game", gameSchema);
