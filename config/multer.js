// // config/multer.js
// import multer from "multer";
// import path from "path";
// import fs from "fs";

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     let uploadPath = "uploads/";
//     if (file.mimetype.startsWith("video/")) {
//       uploadPath += "videos/";
//     } else if (file.mimetype.startsWith("audio/")) {
//       uploadPath += "audios/";
//     } else {
//       return cb(new Error("Invalid file type"), false);
//     }

//     // ✅ Ensure directory exists
//     if (!fs.existsSync(uploadPath)) {
//       fs.mkdirSync(uploadPath, { recursive: true });
//     }

//     cb(null, uploadPath);
//   },
//   filename: function (req, file, cb) {
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     // ✅ Force .mp3 extension
//     cb(null, uniqueSuffix + ".mp3");
//   },
// });

// const fileFilter = (req, file, cb) => {
//   console.log("📎 File received:", file.originalname, file.mimetype);

//   // ✅ Accept video, audio, or MP3 files
//   if (
//     file.mimetype.startsWith("video/") ||
//     file.mimetype.startsWith("audio/") ||
//     file.mimetype === "audio/mpeg"
//   ) {
//     cb(null, true);
//   } else {
//     cb(new Error("Only video and audio files allowed"), false);
//   }
// };

// export const upload = multer({
//   storage,
//   fileFilter,
//   limits: { fileSize: 100 * 1024 * 1024 }, // 100MB limit
// });

// import multer from "multer";
// import path from "path";
// import fs from "fs";

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     let uploadPath = "uploads/";
//     if (file.mimetype.startsWith("video/")) {
//       uploadPath += "videos/";
//     } else if (file.mimetype.startsWith("audio/")) {
//       uploadPath += "audios/";
//     } else {
//       return cb(new Error("Invalid file type"), false);
//     }

//     if (!fs.existsSync(uploadPath)) {
//       fs.mkdirSync(uploadPath, { recursive: true });
//     }
//     cb(null, uploadPath);
//   },
//   filename: function (req, file, cb) {
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     const ext = file.mimetype.startsWith("video/")
//       ? path.extname(file.originalname) || ".webm"
//       : ".mp3";
//     cb(null, `${uniqueSuffix}${ext}`);
//   },
// });

// const fileFilter = (req, file, cb) => {
//   console.log("📎 File received:", file.originalname, file.mimetype);

//   if (
//     file.mimetype.startsWith("video/") ||
//     file.mimetype.startsWith("audio/") ||
//     file.mimetype === "audio/mpeg"
//   ) {
//     cb(null, true);
//   } else {
//     cb(new Error("Only video and audio files allowed"), false);
//   }
// };

// export const upload = multer({
//   storage,
//   fileFilter,
//   limits: { fileSize: 100 * 1024 * 1024 },
// });

import multer from "multer";
import path from "path";
import fs from "fs";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    let uploadPath = "uploads/";
    if (file.mimetype.startsWith("video/")) {
      uploadPath += "videos/";
    } else if (file.mimetype.startsWith("audio/")) {
      uploadPath += "audios/";
    } else {
      return cb(new Error("Invalid file type"), false);
    }

    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    let ext;
    if (file.mimetype.startsWith("video/")) {
      ext =
        path.extname(file.originalname) ||
        (file.mimetype === "video/webm" ? ".webm" : ".mp4");
    } else {
      ext = ".mp3";
    }
    cb(null, `${uniqueSuffix}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  console.log("📎 File received:", file.originalname, file.mimetype);

  if (
    file.mimetype.startsWith("video/") ||
    file.mimetype.startsWith("audio/") ||
    file.mimetype === "audio/mpeg" ||
    file.mimetype === "video/webm" // NEW: Explicit WebM support
  ) {
    cb(null, true);
  } else {
    cb(new Error("Only video and audio files allowed"), false);
  }
};

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 100 * 1024 * 1024 },
});
