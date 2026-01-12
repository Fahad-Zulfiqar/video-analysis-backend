

import path from "path"; // NEW: Import path to fix "path is not defined" error
import fs from "fs";
import asyncHandler from "../../middleware/async.js";
import Video from "../../models/video.js";
import Game from "../../models/Games.js";
import Clip from "../../models/Clips.js";
import { transcodeFile, convertToHLS } from "../../utils/TrancodeFormatter.js";
import mongoose from "mongoose";

// List all videos or by gameId
export const getVideos = asyncHandler(async (req, res) => {
  const { gameId } = req.query;
  const query = gameId ? { game: gameId } : {};
  const videos = await Video.find(query).populate("clips");
  res.json(videos);
});

// Get single video by ID
export const getVideoById = asyncHandler(async (req, res) => {
  const video = await Video.findById(req.params.id).populate("clips");
  if (!video) return res.status(404).json({ message: "Video not found" });
  res.json(video);
});

// NEW: Get single voiceover clip by ID
export const getVoiceoverClipById = asyncHandler(async (req, res) => {
  const video = await Video.findById(req.params.id)
    .populate("clips")
    .populate("originalVideo");
  if (!video || !video.isVoiceoverClip)
    return res.status(404).json({ message: "Voiceover clip not found" });
  res.json(video);
});

// Create a single video (no file upload)
export const createVideo = asyncHandler(async (req, res) => {
  const video = await Video.create(req.body);
  res.status(201).json(video);
});

// POST /videos/:id/annotations
export const addAnnotation = asyncHandler(async (req, res) => {
  const video = await Video.findByIdAndUpdate(
    req.params.id,
    { $push: { annotations: req.body } },
    { new: true }
  );
  if (!video) return res.status(404).json({ message: "Video not found" });
  res.status(201).json(video);
});

// PUT /videos/:videoId/annotations/:annotationId
export const updateAnnotation = asyncHandler(async (req, res) => {
  const { videoId, annotationId } = req.params;

  const video = await Video.findOneAndUpdate(
    { _id: videoId, "annotations._id": annotationId },
    { $set: { "annotations.$": req.body } },
    { new: true }
  );

  if (!video)
    return res.status(404).json({ message: "Video or Annotation not found" });
  res.json(video);
});

// DELETE /videos/:videoId/annotations/:annotationId
export const deleteAnnotation = asyncHandler(async (req, res) => {
  const { videoId, annotationId } = req.params;

  const video = await Video.findByIdAndUpdate(
    videoId,
    { $pull: { annotations: { _id: annotationId } } },
    { new: true }
  );

  if (!video) return res.status(404).json({ message: "Video not found" });
  res.json(video);
});

// MULTIPLE VIDEO FILE UPLOAD (with multer)
// export const uploadMultipleVideos = asyncHandler(async (req, res) => {
//   const gameId = req.body.gameId || req.query.gameId;
//   const startingClipNumber = Number(req.body.clipNumber) || 1;

//   if (!gameId) return res.status(400).json({ message: "GameId required." });
//   if (!req.files || req.files.length === 0)
//     return res.status(400).json({ message: "No files uploaded." });

//   const videos = await Promise.all(
//     req.files.map(async (file, index) => {
//       let fileUrl = file.path.replace(/\\/g, "/");

//       // Transcode WebM to MP4 if needed
//       if (path.extname(fileUrl) === ".webm") {
//         try {
//           fileUrl = await transcodeFile(fileUrl, false);
//         } catch (err) {
//           console.error("Transcode failed:", err);
//           return res.status(500).json({
//             message: "Transcoding failed. Please try again.",
//           });
//         }
//       }

//       const video = await Video.create({
//         game: gameId,
//         title: file.originalname,
//         fileUrl, // Original MP4

//         date: new Date(),
//         annotations: [],
//         clips: [],
//       });

//       // Create initial clip...
//       const initialClip = await Clip.create({
//         videoId: video._id,
//         clipNumber: startingClipNumber + index,
//         startTime: 0,
//         endTime: 0,
//         quarter: "",
//         ODK: "",
//         possession: "",
//         hash: "",
//         down: "",
//         distance: "",
//         startYardline: "",
//         endYardline: "",
//         gainloss: "",
//         touchdown: "",
//         twoPointSuccess: "",
//         turnover: "",
//         dPersonnel: "",
//         formation: "",
//         PlayName: "",
//         motionDir: "",
//         playDirection: "",
//         playType: "",
//         passComplete: "",
//         passDropped: "",
//         receiverNumber: "",
//         passerNumber: "",
//         yac: "",
//         runHole: "",
//         runnerNumber: "",
//         oPenalty: "",
//         PenaltyYards: "",
//         coverage: "",
//         dFront: "",
//         stStunt: "",
//         blitz: "",
//         sack: "",
//         safety: "",
//         sackByNumber: "",
//         toReturnYards: "",
//         toByNumber: "",
//         tackler1Number: "",
//         tackler2Number: "",
//         dPenalty: "",
//         PlayType: "",
//         fgMade: "",
//         kickDistance: "",
//         returnYards: "",
//         returnerNumber: "",
//         blocked: "",
//         blockerNumber: "",
//         onsideKick: "",
//         touchback: "",
//         fairCatch: "",
//       });

//       video.clips.push(initialClip._id);
//       await video.save();

//       return video;
//     })
//   );

//   await Game.findByIdAndUpdate(gameId, {
//     $push: { videos: { $each: videos.map((v) => v._id) } },
//   });

//   res.status(201).json({ videos });
// });
export const uploadMultipleVideos = asyncHandler(async (req, res) => {
  const gameId = req.body.gameId || req.query.gameId;
  const startingClipNumber = Number(req.body.clipNumber) || 1;
  if (!gameId) return res.status(400).json({ message: "GameId required." });
  if (!req.files || req.files.length === 0)
    return res.status(400).json({ message: "No files uploaded." });

  const videos = await Promise.all(
    req.files.map(async (file, index) => {
      let fileUrl = file.path.replace(/\\/g, "/"); // Initial path (may be .webm)

      // Transcode if it's WebM
      if (path.extname(fileUrl) === ".webm") {
        try {
          fileUrl = await transcodeFile(fileUrl, false); // Video to MP4
        } catch (err) {
          console.error("Transcode failed:", err);
          return res
            .status(500)
            .json({ message: "Transcoding failed. Please try again." }); // NEW: Reject upload on transcode error
        }
      }
      const video = await Video.create({
        game: gameId,
        title: file.originalname,
        fileUrl,
        date: new Date(),
        annotations: [],
        clips: [],
      });

      const initialClip = await Clip.create({
        videoId: video._id,
        clipNumber: startingClipNumber + index,
        startTime: 0,
        endTime: 0,
        quarter: "",
        ODK: "",
        possession: "",
        hash: "",
        down: "",
        distance: "",
        startYardline: "",
        endYardline: "",
        gainloss: "",
        touchdown: "",
        twoPointSuccess: "",
        turnover: "",
        dPersonnel: "",
        formation: "",
        PlayName: "",
        motionDir: "",
        playDirection: "",
        playType: "",
        passComplete: "",
        passDropped: "",
        receiverNumber: "",
        passerNumber: "",
        yac: "",
        runHole: "",
        runnerNumber: "",
        oPenalty: "",
        PenaltyYards: "",
        coverage: "",
        dFront: "",
        stStunt: "",
        blitz: "",
        sack: "",
        safety: "",
        sackByNumber: "",
        toReturnYards: "",
        toByNumber: "",
        tackler1Number: "",
        tackler2Number: "",
        dPenalty: "",
        PlayType: "",
        fgMade: "",
        kickDistance: "",
        returnYards: "",
        returnerNumber: "",
        blocked: "",
        blockerNumber: "",
        onsideKick: "",
        touchback: "",
        fairCatch: "",
      });

      video.clips.push(initialClip._id);
      await video.save();

      return video;
    })
  );

  await Game.findByIdAndUpdate(gameId, {
    $push: { videos: { $each: videos.map((v) => v._id) } },
  });

  res.status(201).json({ videos });
});

export const uploadAudio = asyncHandler(async (req, res) => {
  console.log("🎙️ Audio upload request received");
  console.log("Video ID:", req.params.id);
  console.log("File:", req.file);
  console.log("Body:", req.body);

  const video = await Video.findById(req.params.id);
  if (!video) {
    console.error("❌ Video not found:", req.params.id);
    return res.status(404).json({ message: "Video not found" });
  }

  if (!req.file) {
    console.error("❌ No audio file in request");
    return res.status(400).json({ message: "No audio file uploaded." });
  }

  let audioUrl = req.file.path.replace(/\\/g, "/");

  if (
    req.file.mimetype === "audio/webm" ||
    path.extname(req.file.originalname) === ".webm"
  ) {
    try {
      audioUrl = await transcodeFile(audioUrl, true); // Audio to MP3
    } catch (err) {
      console.error("Transcode failed:", err);
      return res
        .status(500)
        .json({ message: "Transcoding failed. Please try again." }); // NEW: Reject upload on transcode error
    }
  }

  // Extract metadata from request body
  const timestamp = parseFloat(req.body.timestamp) || 0;
  const duration = parseFloat(req.body.duration) || 0;

  console.log("✅ Audio file saved:", audioUrl);
  console.log("⏱️ Timestamp:", timestamp);
  console.log("⏱️ Duration:", duration);

  // Create annotation object
  const newAnnotation = {
    type: "audio",
    audioUrl,
    timestamp,
    duration,
  };

  video.annotations.push(newAnnotation);
  await video.save();

  const savedAnnotation = video.annotations[video.annotations.length - 1];

  console.log("✅ Annotation added to video");

  res.status(201).json({
    message: "Audio uploaded and attached successfully",
    audioUrl,
    annotation: savedAnnotation,
    updatedVideo: video,
  });
});

// GET /voiceovers/season/:seasonId (fetch all audio annotations for a season)
export const getVoiceoversBySeason = asyncHandler(async (req, res) => {
  const { seasonId } = req.params;

  // Validate seasonId
  if (!seasonId || !mongoose.isValidObjectId(seasonId)) {
    return res.status(400).json({
      message: "Invalid or missing seasonId. Must be a valid ObjectId.",
    });
  }

  const games = await Game.find({ season: seasonId }).populate({
    path: "videos",
    populate: {
      path: "annotations",
      match: { type: "audio" }, // Only audio annotations
    },
  });

  // Flatten and format for response
  const voiceovers = games.flatMap((game) =>
    game.videos.flatMap((video) =>
      video.annotations.map((ann) => ({
        _id: ann._id,
        audioUrl: ann.audioUrl,
        timestamp: ann.timestamp,
        duration: ann.duration,
        videoTitle: video.title,
        gameOpponent: game.opponent,
        gameDate: game.date,
      }))
    )
  );

  res.json(voiceovers);
});

// UPDATED: Upload voiceover clip and create corresponding Clip (with annotation copying)
export const uploadVoiceoverClip = asyncHandler(async (req, res) => {
  try {
    console.log("📥 Voiceover upload request:", {
      file: req.file?.originalname,
      size: req.file?.size,
      body: req.body,
    });

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded." });
    }

    // ✅ Validate file has content BEFORE processing
    if (req.file.size === 0) {
      console.error("❌ Uploaded file is empty");
      // Clean up empty file
      if (fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      return res.status(400).json({
        message:
          "Uploaded file is empty. Recording may have failed. Please try again.",
      });
    }

    let fileUrl = req.file.path.replace(/\\/g, "/");
    const { originalVideoId, gameId, title, startTime, endTime } = req.body;

    // Validate required fields
    if (!originalVideoId || !gameId) {
      return res.status(400).json({
        message: "Missing required fields: originalVideoId or gameId",
      });
    }

    // ✅ Transcode WebM to MP4
    if (path.extname(fileUrl) === ".webm") {
      try {
        console.log("🔄 Transcoding WebM to MP4...");
        fileUrl = await transcodeFile(fileUrl, false);
        console.log("✅ Transcoded to:", fileUrl);
      } catch (err) {
        console.error("❌ Transcode failed:", err);
        return res.status(500).json({
          message: "Video transcoding failed: " + err.message,
        });
      }
    }

    // Fetch original video for annotations
    const originalVideo = await Video.findById(originalVideoId);
    if (!originalVideo) {
      return res.status(404).json({ message: "Original video not found" });
    }

    const startTimeNum = parseFloat(startTime) || 0;
    const endTimeNum = parseFloat(endTime) || 0;

    // ✅ Copy annotations within time range
    const copiedAnnotations = originalVideo.annotations
      .filter((ann) => {
        const annEnd = ann.timestamp + (ann.duration || 0);
        return ann.timestamp >= startTimeNum && ann.timestamp <= endTimeNum;
      })
      .map((ann) => ({
        ...ann.toObject(),
        timestamp: ann.timestamp - startTimeNum, // Adjust timestamp
        _id: undefined, // Generate new ID
      }));

    console.log(`📋 Copied ${copiedAnnotations.length} annotations`);

    // Create voiceover video document
    const voiceoverVideo = await Video.create({
      game: gameId,
      title: title || "Voiceover Clip",
      fileUrl,
      date: new Date(),
      annotations: copiedAnnotations,
      isVoiceoverClip: true,
      originalVideo: originalVideoId,
      clips: [],
    });

    // Create associated clip
    const voiceoverClip = await Clip.create({
      videoId: voiceoverVideo._id,
      voiceoverVideoId: voiceoverVideo._id,
      clipNumber: originalVideo.clips.length + 1,
      startTime: startTimeNum,
      endTime: endTimeNum,
      fileUrl,
      isVoiceover: true,
    });

    voiceoverVideo.clips.push(voiceoverClip._id);
    await voiceoverVideo.save();

    // Update original video's clips array
    await Video.findByIdAndUpdate(originalVideoId, {
      $push: { clips: voiceoverClip._id },
    });

    console.log("✅ Voiceover clip saved successfully");

    res.status(201).json({
      message: "Voiceover clip uploaded successfully",
      video: voiceoverVideo,
      clip: voiceoverClip,
    });
  } catch (error) {
    console.error("💥 Error in uploadVoiceoverClip:", error);
    res.status(500).json({
      message: "Error processing voiceover clip: " + error.message,
    });
  }
});

// UPDATED: Fetch voiceover clips by season (include annotations count)
export const getVoiceoverClipsBySeason = asyncHandler(async (req, res) => {
  const { seasonId } = req.params;

  if (!seasonId || !mongoose.isValidObjectId(seasonId)) {
    return res.status(400).json({ message: "Invalid or missing seasonId." });
  }

  const games = await Game.find({ season: seasonId }).select(
    "_id opponent date"
  );

  const voiceoverVideos = await Video.find({
    game: { $in: games.map((g) => g._id) },
    isVoiceoverClip: true,
  })
    .populate("game", "opponent date")
    .populate("originalVideo", "title clips");

  const voiceoverClips = voiceoverVideos.map((video) => ({
    _id: video._id,
    fileUrl: video.fileUrl,
    title: video.title,
    gameOpponent: video.game?.opponent || "Unknown",
    gameDate: video.game?.date,
    originalVideoId: video.originalVideo?._id,
    annotationsCount: video.annotations.length, // NEW: Include count
    duration: 0, // Can calculate if needed
  }));

  res.json(voiceoverClips);
});
