// models/RushingStats.js
import { Schema, model, Types } from "mongoose";

const rushingStatsSchema = new Schema(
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
      type: Number,
      //   type: Types.ObjectId,
      //   ref: "Game",
      //   required: true,
    },

    // Rushing Statistics
    RunAttempts: {
      type: Number,
      default: 0,
      min: 0,
    },
    RunYds: {
      type: Number,
      default: 0,
    },
    YdsperCarry: {
      type: Number,
      default: 0,
    },
    RunTDs: {
      type: Number,
      default: 0,
      min: 0,
    },
    LongRun: {
      type: Number,
      default: 0,
      min: 0,
    },
    FumblesLost: {
      type: Number,
      default: 0,
      min: 0,
    },
    isOpponent: {
      type: Boolean,
      default: false, // false = home team (Balingen Bucks), true = opponent
    },
    season: {
      type: String,
      //   required: true,
    },
  },
  {
    timestamps: true,
  }
);

// rushingStatsSchema.index({ player: 1, game: 1 });
// rushingStatsSchema.index({ season: 1 });

// Calculate yards per carry before save
rushingStatsSchema.pre("save", function (next) {
  if (this.runAttempts > 0) {
    this.ydsPerCarry = Math.round((this.runYds / this.runAttempts) * 100) / 100;
  }
  next();
});

export default model("RushingStats", rushingStatsSchema);
