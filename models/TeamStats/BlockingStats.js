// models/BlockingStats.js
import { Schema, model, Types } from "mongoose";

const blockingStatsSchema = new Schema(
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

    pancakes: {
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

// Add a compound index

// blockingStatsSchema.index({ season: 1 });

export default model("BlockingStats", blockingStatsSchema);
