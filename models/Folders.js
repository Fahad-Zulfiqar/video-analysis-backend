const folderSchema = new Schema(
  {
    seasonId: { type: Schema.Types.ObjectId, ref: "Season", required: true },
    parentFolderId: { type: Schema.Types.ObjectId, ref: "Folder" }, // allow nesting
    name: { type: String, required: true },
    description: { type: String },
    color: { type: String, default: "#ffffff" },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    sharedWith: [
      {
        userId: { type: Schema.Types.ObjectId, ref: "User" },
        permission: { type: String, enum: ["view", "edit"], default: "view" },
        sharedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

folderSchema.index({ seasonId: 1, name: 1 });
export default model("Folder", folderSchema);
