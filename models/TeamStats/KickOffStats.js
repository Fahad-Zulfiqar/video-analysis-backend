// models/KickOffStats.js
import { Schema, model, Types } from "mongoose";

const kickoffStatsSchema = new Schema(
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

    puntRets: {
      type: Number,
      default: 0,
      min: 0,
    },
    puntRetsYds: {
      type: Number,
      default: 0,
      min: 0,
    },
    kickRets: {
      type: Number,
      default: 0,
      min: 0,
    },
    kickRetYds: {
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

// kickoffStatsSchema.index({ player: 1, game: 1 });
// kickoffStatsSchema.index({ season: 1 });

export default model("KickOffStats", kickoffStatsSchema);
