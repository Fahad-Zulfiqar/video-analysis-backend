// import express from "express";
// import dotenv from "dotenv";
// import connectDB from "./config/db.js";
// import cookieParser from "cookie-parser";
// import cors from "cors";

// // Routes
// import auth from "./routes/auth.js";

// // import uploadFile from "./routes/upload.js";

// // Load environment variables
// dotenv.config();

// // Connect to database
// connectDB();

// const corsOptions = {
//   origin: "*", // Match your frontend URL
//   credentials: true, // Allows cookies to be sent
// };

// const app = express();
// const port = process.env.PORT || 5050;

// // Middleware
// app.use(express.json()); // Body parser for JSON requests
// app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser());
// app.use(cors(corsOptions)); // Enable cross-origin requests

// // Mount routes
// app.use("/api/v1/auth", auth);

// // Error handling middleware
// // app.use(notFound);
// // app.use(errorHandler);

// // Start the server
// app.listen(port, () => {
//   console.log(`Server running in ${process.env.NODE_ENV} mode on port ${port}`);
// });

import path from "path";
import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import dashboard from "./routes/dashboard.js";
import auth from "./routes/auth.js";
import team from "./routes/MyTeam/team.js";
import athlete from "./routes/MyTeam/athletes.js";
import coache from "./routes/MyTeam/coaches.js";
import parent from "./routes/MyTeam/parents.js";
//teamStats
import teamTotal from "./routes/TeamStats/teamTotal.js";
import passing from "./routes/TeamStats/Passing.js";
import rushing from "./routes/TeamStats/Rushing.js";
import receiving from "./routes/TeamStats/Receiving.js";
import defense from "./routes/TeamStats/defense.js";
import kicking from "./routes/TeamStats/kicking.js";
import kicksOff from "./routes/TeamStats/kickingOff.js";
import blocking from "./routes/TeamStats/blocking.js";
//video-editor
import Season from "./routes/VideoEditor/Season.js";
import Video from "./routes/VideoEditor/Video.js";
import Game from "./routes/VideoEditor/Game.js";
import ClipsStats from "./routes/VideoEditor/ClipsStats.js";

import multer from "multer";

import { fileURLToPath } from "url";

dotenv.config();
connectDB();

const app = express();
const port = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const allowedOrigins = [
  "http://localhost:3000",
  "https://video-analysis-navy.vercel.app",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"), {
    setHeaders: (res, filePath) => {
      if (filePath.endsWith(".webm")) res.type("video/webm");
      else if (filePath.endsWith(".mp4")) res.type("video/mp4");
      else if (filePath.endsWith(".mp3")) res.type("audio/mpeg");
    },
  })
);

app.use("/api/v1/auth", auth);
app.use("/api/v1/dashboard", dashboard);
app.use("/api/v1/teams", team);
app.use("/api/v1/athletes", athlete);
app.use("/api/v1/coaches", coache);
app.use("/api/v1/parents", parent);
//team-stats
app.use("/api/v1/teamsTotal", teamTotal);
app.use("/api/v1/passings", passing);
app.use("/api/v1/rushings", rushing);
app.use("/api/v1/receivings", receiving);
app.use("/api/v1/kickings", kicking);
app.use("/api/v1/kicksOff", kicksOff);
app.use("/api/v1/defenses", defense);
app.use("/api/v1/blockings", blocking);
//video-editor
app.use("/api/v1/clips", ClipsStats);
app.use("/api/v1/games", Game);
app.use("/api/v1/seasons", Season);
app.use("/api/v1/videos", Video);

// app.use(
//   "/uploads/videos",
//   express.static(path.join(__dirname, "uploads/videos"))
// );
// app.use(
//   "/uploads/audios",
//   express.static(path.join(__dirname, "uploads/audios"))
// );

console.log("logs");

app.use((err, req, res, next) => {
  // Multer errors
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ message: err.message, type: "MulterError" });
  }
  // Custom file filter error
  if (err.message && err.message.includes("Only video files allowed")) {
    return res.status(400).json({ message: err.message });
  }

  console.error(err);
  res
    .status(500)
    .json({ message: "Internal Server Error", error: err.message });
});

app.listen(port, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${port}`);
});
