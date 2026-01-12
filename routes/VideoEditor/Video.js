// import { Router } from "express";
// import {
//   getVideos,
//   getVideoById,
//   createVideo,
//   // updateVideoAnnotations,
//   addAnnotation,
//   updateAnnotation,
//   deleteAnnotation,
//   uploadMultipleVideos,
//   uploadAudio,
//   getVoiceoversBySeason,
//   getVoiceoverClipsBySeason,
//   uploadVoiceoverClip,
// } from "../../controllers/VideoEditor/VideoController.js";
// import { upload } from "../../config/multer.js";
// const router = Router();

// router.route("/").get(getVideos).post(createVideo);
// router.route("/:id/annotations").post(addAnnotation);
// router
//   .route("/:videoId/annotations/:annotationId")
//   .put(updateAnnotation)
//   .delete(deleteAnnotation);
// router.route("/:id").get(getVideoById);
// router
//   .route("/upload-multiple")
//   .post(upload.array("videos", 10), uploadMultipleVideos);
// router.route("/:id/audio").post(upload.single("audio"), uploadAudio);
// router.route("/voiceovers/season/:seasonId").get(getVoiceoversBySeason);

// router
//   .route("/voiceover-clip-upload")
//   .post(upload.single("voiceover"), uploadVoiceoverClip);

// router
//   .route("/voiceover-clips/season/:seasonId")
//   .get(getVoiceoverClipsBySeason);

// export default router;

// import { Router } from "express";
// import {
//   getVideos,
//   getVideoById,
//   createVideo,
//   addAnnotation,
//   updateAnnotation,
//   deleteAnnotation,
//   uploadMultipleVideos,
//   uploadAudio,
//   getVoiceoversBySeason,
//   getVoiceoverClipsBySeason,
//   uploadVoiceoverClip,
// } from "../../controllers/VideoEditor/VideoController.js";
// import { upload } from "../../config/multer.js";

// const router = Router();

// router.route("/").get(getVideos).post(createVideo);
// router.route("/:id/annotations").post(addAnnotation);
// router
//   .route("/:videoId/annotations/:annotationId")
//   .put(updateAnnotation)
//   .delete(deleteAnnotation);
// router.route("/:id").get(getVideoById);
// router
//   .route("/upload-multiple")
//   .post(upload.array("videos", 10), uploadMultipleVideos);
// router.route("/:id/audio").post(upload.single("audio"), uploadAudio);
// router.route("/voiceovers/season/:seasonId").get(getVoiceoversBySeason);

// router
//   .route("/:id/voiceover-clip")
//   .post(upload.single("voiceover"), uploadVoiceoverClip);

// router
//   .route("/voiceover-clips/season/:seasonId")
//   .get(getVoiceoverClipsBySeason);

// export default router;

import { Router } from "express";
import {
  getVideos,
  getVideoById,
  createVideo,
  addAnnotation,
  updateAnnotation,
  deleteAnnotation,
  uploadMultipleVideos,
  uploadAudio,
  getVoiceoversBySeason,
  getVoiceoverClipsBySeason,
  uploadVoiceoverClip,
  getVoiceoverClipById, // NEW
} from "../../controllers/VideoEditor/VideoController.js";

import { upload } from "../../config/multer.js";

const router = Router();

router.route("/").get(getVideos).post(createVideo);
router.route("/:id/annotations").post(addAnnotation);
router
  .route("/:videoId/annotations/:annotationId")
  .put(updateAnnotation)
  .delete(deleteAnnotation);
router.route("/:id").get(getVideoById);
router.route("/:id/voiceover-clip").get(getVoiceoverClipById); // NEW: Single voiceover fetch
router
  .route("/upload-multiple")
  .post(upload.array("videos", 10), uploadMultipleVideos);
router.route("/:id/audio").post(upload.single("audio"), uploadAudio);
router.route("/voiceovers/season/:seasonId").get(getVoiceoversBySeason);

router
  .route("/:id/voiceover-clip")
  .post(upload.single("voiceover"), uploadVoiceoverClip);

router
  .route("/voiceover-clips/season/:seasonId")
  .get(getVoiceoverClipsBySeason);

export default router;
