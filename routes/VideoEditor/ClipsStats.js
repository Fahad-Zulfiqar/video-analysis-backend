import { Router } from "express";
import {
  getClips,
  getClipById,
  createClip,
  updateClip,
  deleteClip,
} from "../../controllers/VideoEditor/ClipsStatsController.js";
const router = Router();

router.route("/").get(getClips).post(createClip);
router.route("/:id").get(getClipById).put(updateClip).delete(deleteClip);

export default router;
