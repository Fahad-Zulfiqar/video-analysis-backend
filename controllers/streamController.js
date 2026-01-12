import fs from "fs";
import path from "path";
import asyncHandler from "../middleware/async.js";

// Serve HLS playlist AND segments (combined)
export const streamHLSPlaylist = asyncHandler(async (req, res) => {
  // Get everything after /stream/hls/
  const relativePath = req.params[0]; // e.g., "uploads/videos/clip1_hls/playlist.m3u8"

  // ✅ Fix: Replace forward slashes to match Windows paths
  const normalizedPath = relativePath.replace(/\//g, path.sep);
  const fullPath = path.join(process.cwd(), normalizedPath);

  console.log("🎬 HLS request:", {
    relativePath,
    normalizedPath,
    fullPath,
    exists: fs.existsSync(fullPath),
  });

  if (!fs.existsSync(fullPath)) {
    console.error("❌ File not found:", fullPath);
    return res
      .status(404)
      .json({ message: "HLS file not found", path: relativePath });
  }

  const stat = fs.statSync(fullPath);
  const ext = path.extname(fullPath).toLowerCase();

  // Set correct Content-Type
  if (ext === ".m3u8") {
    res.setHeader("Content-Type", "application/vnd.apple.mpegurl");
    res.setHeader("Cache-Control", "no-cache");
  } else if (ext === ".ts") {
    res.setHeader("Content-Type", "video/MP2T");
    res.setHeader("Content-Length", stat.size);
    res.setHeader("Cache-Control", "public, max-age=31536000");
  }

  // Enable CORS for HLS
  res.setHeader("Access-Control-Allow-Origin", "*");

  fs.createReadStream(fullPath).pipe(res);
});

// Fallback: Regular video streaming with range support
export const streamVideo = asyncHandler(async (req, res) => {
  const relativePath = req.params[0];
  const normalizedPath = relativePath.replace(/\//g, path.sep);
  const fullPath = path.join(process.cwd(), normalizedPath);

  console.log("📹 Video request:", {
    relativePath,
    fullPath,
    exists: fs.existsSync(fullPath),
  });

  if (!fs.existsSync(fullPath)) {
    console.error("❌ Video not found:", fullPath);
    return res.status(404).json({ message: "Video not found" });
  }

  const stat = fs.statSync(fullPath);
  const fileSize = stat.size;
  const range = req.headers.range;

  const ext = path.extname(fullPath).toLowerCase();
  const contentType =
    {
      ".mp4": "video/mp4",
      ".webm": "video/webm",
      ".mp3": "audio/mpeg",
    }[ext] || "application/octet-stream";

  if (range) {
    const parts = range.replace(/bytes=/, "").split("-");
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
    const chunkSize = end - start + 1;

    if (start >= fileSize || end >= fileSize) {
      res.status(416).set({ "Content-Range": `bytes */${fileSize}` });
      return res.end();
    }

    const stream = fs.createReadStream(fullPath, { start, end });

    res.status(206).set({
      "Content-Range": `bytes ${start}-${end}/${fileSize}`,
      "Accept-Ranges": "bytes",
      "Content-Length": chunkSize,
      "Content-Type": contentType,
      "Access-Control-Allow-Origin": "*",
    });

    stream.pipe(res);
  } else {
    res.status(200).set({
      "Content-Length": fileSize,
      "Content-Type": contentType,
      "Accept-Ranges": "bytes",
      "Access-Control-Allow-Origin": "*",
    });

    fs.createReadStream(fullPath).pipe(res);
  }
});
