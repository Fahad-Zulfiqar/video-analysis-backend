import { Schema, model } from "mongoose";

const coachSchema = new Schema(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      // required: [true, "Please add an email"],
      unique: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Please add a valid email",
      ],
    },
    phone: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      default: "coach",
    },
    season: {
      type: String,
      //   required: true,
    },

    // Activity tracking fields
    viewingTime: {
      type: Number,
      default: 0,
      min: 0,
    },
    lastLogin: {
      type: Date,
      default: null,
    },
    expDate: {
      type: Date,
      default: function () {
        return new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);
      },
    },
    isActive: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default model("Coaches", coachSchema);
