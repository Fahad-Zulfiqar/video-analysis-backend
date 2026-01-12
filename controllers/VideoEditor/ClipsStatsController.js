

import asyncHandler from "../../middleware/async.js";
import Clips from "../../models/Clips.js";
import Video from "../../models/video.js";

// List all clips or by videoId
export const getClips = asyncHandler(async (req, res) => {
  const { videoId } = req.query;
  const query = videoId ? { videoId } : {};
  const clips = await Clips.find(query).populate("voiceoverVideoId");
  res.json(clips);
});

// Get single clip by ID
export const getClipById = asyncHandler(async (req, res) => {
  const clip = await Clips.findById(req.params.id).populate("voiceoverVideoId");
  if (!clip) return res.status(404).json({ message: "Clip not found" });
  res.json(clip);
});

// Create new clip
export const createClip = asyncHandler(async (req, res) => {
  const clip = await Clips.create(req.body);
  // 2. Update the Video
  await Video.findByIdAndUpdate(
    clip.videoId, // or req.body.videoId
    { $addToSet: { clips: clip._id } }, // avoid duplicates
    { new: true }
  );
  res.status(201).json(clip);
});

// Update a clip
export const updateClip = asyncHandler(async (req, res) => {
  const clip = await Clips.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!clip) return res.status(404).json({ message: "Clip not found" });
  res.json(clip);
});

// Delete a clip
export const deleteClip = asyncHandler(async (req, res) => {
  const clip = await Clips.findByIdAndDelete(req.params.id);
  if (!clip) return res.status(404).json({ message: "Clip not found" });
  res.json({ message: "Clip deleted" });
});
