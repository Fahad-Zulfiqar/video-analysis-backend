import { Schema, model } from "mongoose";

const teamInfoSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

export default model("TeamInfo", teamInfoSchema);
