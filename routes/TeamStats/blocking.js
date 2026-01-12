import { Router } from "express";
import {
  blocking,
  getHomeTeamBlockingStats,
  getOpponentBlockingStats,
} from "../../controllers/TeamStats/BlockingController.js";
import { protect, checkAdminOrCoach } from "../../middleware/auth.js";
const router = Router();

router.use(protect);
router.use(checkAdminOrCoach);

router.route("/").get(blocking);
router.route("/home").get(getHomeTeamBlockingStats);
router.route("/opponents").get(getOpponentBlockingStats);

export default router;
