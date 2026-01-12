// models/KickingStats.js
import { Schema, model, Types } from "mongoose";

const kickingStatsSchema = new Schema(
  {
    // teamInfo: {
    //   type: Types.ObjectId,
    //   ref: "TeamInfo",
    //   //   required: true,
    // },
    Name: {
      type: String,
      //   type: Types.ObjectId,
      //   ref: "Player",
      //   required: true,
    },
    Jersey: {
      type: Number,
      //   required: true,
    },
    Game: {
      type: String,
      //   type: Types.ObjectId,
      //   ref: "Game",
      //   required: true,
    },

    // Kicking Statistics
    punts: {
      type: Number,
      default: 0,
      min: 0,
    },
    puntYds: {
      type: Number,
      default: 0,
    },
    fgAttempts: {
      type: Number,
      default: 0,
      min: 0,
    },
    fgMade: {
      type: Number,
      default: 0,
      min: 0,
    },
    patAttempts: {
      // Point After Touchdown
      type: Number,
      default: 0,
      min: 0,
    },
    patMade: {
      type: Number,
      default: 0,
      min: 0,
    },
    kickOffs: {
      type: Number,
      default: 0,
      min: 0,
    },
    kickoffYds: {
      type: Number,
      default: 0,
    },
    isOpponent: {
      type: Boolean,
      default: false, // false = home team (Balingen Bucks), true = opponent
    },
    // season: {
    //   type: String,
    //   //   required: true,
    // },
  },
  {
    timestamps: true,
  }
);

// kickingStatsSchema.index({ player: 1, game: 1 });
// kickingStatsSchema.index({ season: 1 });

export default model("KickingStats", kickingStatsSchema);
