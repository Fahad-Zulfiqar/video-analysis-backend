// // models/PassingStats.js
// import { Schema, model, Types } from "mongoose";

// const passingStatsSchema = new Schema(
//   {
//     // teamInfo: {
//     //   type: Types.ObjectId,
//     //   ref: "TeamInfo",
//     //   //   required: true,
//     // },
//     Team: {
//       type: String,
//       //   type: Types.ObjectId,
//       //   ref: "Player",
//       //   required: true,
//     },
//     Jersey: {
//       type: Number,
//       //   required: true,
//     },
//     Game: {
//       type: String,
//       //   type: Types.ObjectId,
//       //   ref: "Game",
//       //   required: true,
//     },

//     // Passing Statistics
//     passComps: {
//       type: Number,
//       default: 0,
//       min: 0,
//     },
//     passAttempts: {
//       type: Number,
//       default: 0,
//       min: 0,
//     },
//     compPercentage: {
//       type: Number,
//       default: 0,
//       min: 0,
//       max: 100,
//     },
//     passYds: {
//       type: Number,
//       default: 0,
//       min: 0,
//     },
//     passTDs: {
//       type: Number,
//       default: 0,
//       min: 0,
//     },
//     intsThrown: {
//       type: Number,
//       default: 0,
//       min: 0,
//     },
//     longPass: {
//       type: Number,
//       default: 0,
//       min: 0,
//     },
//     fumblesLost: {
//       type: Number,
//       default: 0,
//       min: 0,
//     },
//     // season: {
//     //   type: String,
//     //   //   required: true,
//     // },
//   },
//   {
//     timestamps: true,
//   }
// );

// // passingStatsSchema.index({ season: 1 });
// // passingStatsSchema.index({ player: 1, season: 1 });

// // Calculate completion percentage before save
// passingStatsSchema.pre("save", function (next) {
//   if (this.passAttempts > 0) {
//     this.compPercentage =
//       Math.round((this.passComps / this.passAttempts) * 100 * 100) / 100;
//   }
//   next();
// });

// export default model("PassingStats", passingStatsSchema);

// models/TeamStats/PassingStats.js
import { Schema, model } from "mongoose";

const passingStatsSchema = new Schema(
  {
    Team: {
      type: String,
      required: true,
    },
    Jersey: {
      type: Number,
      required: true,
    },
    Game: {
      type: String, // or Number, based on your preference
      required: true,
    },
    // Passing Statistics
    passComps: {
      type: Number,
      default: 0,
      min: 0,
    },
    passAttempts: {
      type: Number,
      default: 0,
      min: 0,
    },
    compPercentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    passYds: {
      type: Number,
      default: 0,
      min: 0,
    },
    passTDs: {
      type: Number,
      default: 0,
      min: 0,
    },
    intsThrown: {
      type: Number,
      default: 0,
      min: 0,
    },
    longPass: {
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
  },
  {
    timestamps: true,
  }
);

// Calculate completion percentage before save
passingStatsSchema.pre("save", function (next) {
  if (this.passAttempts > 0) {
    this.compPercentage =
      Math.round((this.passComps / this.passAttempts) * 100 * 100) / 100;
  }
  next();
});

export default model("PassingStats", passingStatsSchema);
