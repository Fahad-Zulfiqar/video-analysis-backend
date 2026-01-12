// models/DefenseStats.js
import { Schema, model, Types } from "mongoose";

const defenseStatsSchema = new Schema(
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

    // Defense Statistics
    ints: {
      // Interceptions
      type: Number,
      default: 0,
      min: 0,
    },
    forcedFumbles: {
      type: Number,
      default: 0,
      min: 0,
    },
    fumblesRecov: {
      type: Number,
      default: 0,
      min: 0,
    },
    tackles: {
      type: Number,
      default: 0,
      min: 0,
    },
    tckAst: {
      // Tackle Assists
      type: Number,
      default: 0,
      min: 0,
    },
    tTicks: {
      // Total Tackles
      type: Number,
      default: 0,
      min: 0,
    },
    TFLs: {
      // Tackles for Loss
      type: Number,
      default: 0,
      min: 0,
    },
    sacks: {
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

// defenseStatsSchema.index({ player: 1, game: 1 });
// defenseStatsSchema.index({ season: 1 });

// Calculate total tackles before save
defenseStatsSchema.pre("save", function (next) {
  this.tTicks = this.tackles + this.tckAst;
  next();
});

export default model("DefenseStats", defenseStatsSchema);
