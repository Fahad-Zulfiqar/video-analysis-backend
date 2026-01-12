// ✅ FIX: transcodeFile with proper error handling
import ffmpeg from "fluent-ffmpeg";
import path from "path";
import fs from "fs";

export const transcodeFile = (inputPath, isAudio = false) => {
  return new Promise((resolve, reject) => {
    // Validate input file exists and has content
    if (!fs.existsSync(inputPath)) {
      return reject(new Error(`Input file not found: ${inputPath}`));
    }

    const stats = fs.statSync(inputPath);
    if (stats.size === 0) {
      return reject(new Error("Input file is empty"));
    }

    console.log("🎬 Starting transcode:", {
      input: inputPath,
      size: stats.size,
      isAudio,
    });

    // Generate output path
    const ext = isAudio ? ".mp3" : ".mp4";
    const outputPath = inputPath.replace(/\.(webm|wav|mp3|mp4)$/, ext);

    // Skip if already in target format
    if (inputPath.endsWith(ext)) {
      console.log("✅ File already in target format");
      return resolve(inputPath);
    }

    ffmpeg.ffprobe(inputPath, (err, metadata) => {
      if (err) {
        console.error("❌ FFprobe failed:", err.message);
        return reject(new Error(`Invalid input file: ${err.message}`));
      }

      console.log("✅ FFprobe successful, duration:", metadata.format.duration);

      const command = ffmpeg(inputPath)
        .output(outputPath)
        .on("start", (commandLine) => {
          console.log("🎬 FFmpeg command:", commandLine);
        })
        .on("progress", (progress) => {
          console.log("⏳ Processing:", progress.percent?.toFixed(2) + "%");
        })
        .on("end", () => {
          console.log("✅ Transcoding complete:", outputPath);
          // Clean up original file
          try {
            fs.unlinkSync(inputPath);
            console.log("🗑️ Original file deleted");
          } catch (e) {
            console.warn("⚠️ Could not delete original:", e.message);
          }
          resolve(outputPath);
        })
        .on("error", (err, stdout, stderr) => {
          console.error("❌ Transcoding failed:", {
            error: err.message,
            stderr,
          });
          reject(err);
        });

      // Add codec settings
      if (isAudio) {
        command.audioCodec("libmp3lame").audioBitrate("192k").noVideo();
      } else {
        command.videoCodec("libx264").audioCodec("aac").outputOptions([
          "-preset fast",
          "-crf 23",
          "-movflags +faststart", // Enable streaming
        ]);
      }

      command.run();
    });
  });
};

// NEW: Convert video to HLS format
export const convertToHLS = (inputPath) => {
  return new Promise((resolve, reject) => {
    if (!fs.existsSync(inputPath)) {
      return reject(new Error(`Input file not found: ${inputPath}`));
    }

    const stats = fs.statSync(inputPath);
    if (stats.size === 0) {
      return reject(new Error("Input file is empty"));
    }

    console.log("🎬 Starting HLS conversion:", inputPath);

    // Create output directory for HLS segments
    const inputDir = path.dirname(inputPath);
    const inputName = path.basename(inputPath, path.extname(inputPath));
    const hlsDir = path.join(inputDir, `${inputName}_hls`);

    if (!fs.existsSync(hlsDir)) {
      fs.mkdirSync(hlsDir, { recursive: true });
    }

    const playlistPath = path.join(hlsDir, "playlist.m3u8");
    const segmentPattern = path.join(hlsDir, "segment_%03d.ts");

    ffmpeg(inputPath)
      .outputOptions([
        "-codec: copy", // Copy without re-encoding if possible
        "-start_number 0", // Start segment numbering at 0
        "-hls_time 10", // 10-second segments
        "-hls_list_size 0", // Include all segments in playlist
        "-f hls", // HLS format
        "-hls_segment_filename",
        segmentPattern,
        "-hls_flags independent_segments", // Each segment is independently decodable
      ])
      .output(playlistPath)
      .on("start", (commandLine) => {
        console.log("🎬 FFmpeg command:", commandLine);
      })
      .on("progress", (progress) => {
        console.log("⏳ HLS Progress:", progress.percent?.toFixed(2) + "%");
      })
      .on("end", () => {
        console.log("✅ HLS conversion complete:", playlistPath);
        resolve(hlsDir); // Return directory path
      })
      .on("error", (err, stdout, stderr) => {
        console.error("❌ HLS conversion failed:", {
          error: err.message,
          stderr,
        });
        reject(err);
      })
      .run();
  });
};

// NEW: Convert to multiple quality levels (adaptive bitrate)
export const convertToAdaptiveHLS = (inputPath) => {
  return new Promise((resolve, reject) => {
    if (!fs.existsSync(inputPath)) {
      return reject(new Error(`Input file not found: ${inputPath}`));
    }

    console.log("🎬 Starting adaptive HLS conversion:", inputPath);

    const inputDir = path.dirname(inputPath);
    const inputName = path.basename(inputPath, path.extname(inputPath));
    const hlsDir = path.join(inputDir, `${inputName}_hls`);

    if (!fs.existsSync(hlsDir)) {
      fs.mkdirSync(hlsDir, { recursive: true });
    }

    // Create master playlist path
    const masterPlaylist = path.join(hlsDir, "master.m3u8");

    // Get video info first
    ffmpeg.ffprobe(inputPath, (err, metadata) => {
      if (err) {
        console.error("❌ FFprobe failed:", err.message);
        return reject(new Error(`Invalid input file: ${err.message}`));
      }

      const videoStream = metadata.streams.find(
        (s) => s.codec_type === "video"
      );
      const originalHeight = videoStream?.height || 720;

      // Define quality variants based on original resolution
      const variants = [];

      if (originalHeight >= 1080) {
        variants.push(
          { name: "1080p", height: 1080, bitrate: "5000k" },
          { name: "720p", height: 720, bitrate: "2800k" },
          { name: "480p", height: 480, bitrate: "1400k" },
          { name: "360p", height: 360, bitrate: "800k" }
        );
      } else if (originalHeight >= 720) {
        variants.push(
          { name: "720p", height: 720, bitrate: "2800k" },
          { name: "480p", height: 480, bitrate: "1400k" },
          { name: "360p", height: 360, bitrate: "800k" }
        );
      } else {
        variants.push(
          { name: "480p", height: 480, bitrate: "1400k" },
          { name: "360p", height: 360, bitrate: "800k" }
        );
      }

      let completed = 0;

      // Generate each quality variant
      variants.forEach((variant) => {
        const variantDir = path.join(hlsDir, variant.name);
        if (!fs.existsSync(variantDir)) {
          fs.mkdirSync(variantDir, { recursive: true });
        }

        const playlistPath = path.join(variantDir, "playlist.m3u8");
        const segmentPattern = path.join(variantDir, "segment_%03d.ts");

        ffmpeg(inputPath)
          .size(`?x${variant.height}`) // Scale to target height, preserve aspect ratio
          .videoBitrate(variant.bitrate)
          .outputOptions([
            "-c:v libx264",
            "-c:a aac",
            "-ac 2",
            "-ar 48000",
            "-b:a 128k",
            "-start_number 0",
            "-hls_time 10",
            "-hls_list_size 0",
            "-f hls",
            `-hls_segment_filename ${segmentPattern}`,
            "-hls_flags independent_segments",
          ])
          .output(playlistPath)
          .on("progress", (progress) => {
            console.log(
              `⏳ ${variant.name} Progress:`,
              progress.percent?.toFixed(2) + "%"
            );
          })
          .on("end", () => {
            console.log(`✅ ${variant.name} complete`);
            completed++;

            if (completed === variants.length) {
              // Generate master playlist
              generateMasterPlaylist(hlsDir, variants, masterPlaylist);
              console.log("✅ All variants complete");
              resolve(hlsDir);
            }
          })
          .on("error", (err) => {
            console.error(`❌ ${variant.name} failed:`, err.message);
            reject(err);
          })
          .run();
      });
    });
  });
};

// Helper to generate master playlist
function generateMasterPlaylist(hlsDir, variants, masterPlaylist) {
  let masterContent = "#EXTM3U#EXT-X-VERSION:3";

  variants.forEach((variant) => {
    const bandwidth = parseInt(variant.bitrate) * 1000; // Convert to bits
    masterContent += `#EXT-X-STREAM-INF:BANDWIDTH=${bandwidth},RESOLUTION=?x${variant.height}
`;
    masterContent += `${variant.name}/playlist.m3u8
`;
  });

  fs.writeFileSync(masterPlaylist, masterContent);
  console.log("✅ Master playlist generated:", masterPlaylist);
}
