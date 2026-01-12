// models/TeamStats.js - Aggregate team statistics
import { Schema, model, Types } from "mongoose";

const teamTotalStatsSchema = new Schema(
  {
    teamInfo: {
      type: Types.ObjectId,
      ref: "TeamInfo",
      //   required: true,
    },
    team: {
      type: String,
      required: true,
    },
    game: {
      type: String,
      //   type: Types.ObjectId,
      //   ref: "Game",
      //   required: true,
    },
    season: {
      type: String,
      //   required: true,
    },

    // Team Totals (aggregated from individual stats)
    totalYards: {
      type: Number,
      default: 0,
    },
    runYards: {
      type: Number,
      default: 0,
    },
    yardsPerCarry: {
      type: Number,
      default: 0,
    },
    TFLs: {
      type: Number,
      default: 0,
    },
    fumblesLost: {
      type: Number,
      default: 0,
    },
    runAttempts: {
      type: Number,
      default: 0,
    },
    runTDs: {
      type: Number,
      default: 0,
    },
    passComps: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// teamTotalStatsSchema.index({ season: 1 });

// Calculate total tackles before save
teamTotalStatsSchema.pre("save", function (next) {
  this.tTicks = this.tackles + this.tckAst;
  next();
});

export default model("TeamTotalStats", teamTotalStatsSchema);
