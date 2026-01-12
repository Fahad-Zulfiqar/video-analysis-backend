// models/ReceivingStats.js
import { Schema, model, Types } from "mongoose";

const receivingStatsSchema = new Schema(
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

    // Receiving Statistics
    catches: {
      type: Number,
      default: 0,
      min: 0,
    },
    targets: {
      type: Number,
      default: 0,
      min: 0,
    },
    passesDropped: {
      type: Number,
      default: 0,
      min: 0,
    },
    recYds: {
      type: Number,
      default: 0,
    },
    YAC: {
      // Yards After Catch
      type: Number,
      default: 0,
    },
    ydsPerCatch: {
      type: Number,
      default: 0,
    },
    recTDs: {
      type: Number,
      default: 0,
      min: 0,
    },
    longRec: {
      type: Number,
      default: 0,
      min: 0,
    },
    fumblesLost: {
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

// receivingStatsSchema.index({ player: 1, game: 1 });
// receivingStatsSchema.index({ season: 1 });

// Calculate yards per catch before save
receivingStatsSchema.pre("save", function (next) {
  if (this.catches > 0) {
    this.ydsPerCatch = Math.round((this.recYds / this.catches) * 100) / 100;
  }
  next();
});

export default model("ReceivingStats", receivingStatsSchema);
