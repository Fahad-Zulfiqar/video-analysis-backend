import { Router } from "express";
import {
  getHomeTeamRushingStats,
  getOpponentRushingStats,
  rushing,
} from "../../controllers/TeamStats/RushingController.js";
import { protect, checkAdminOrCoach } from "../../middleware/auth.js";
const router = Router();

router.use(protect);
router.use(checkAdminOrCoach);

router.route("/").get(rushing);
router.route("/home").get(getHomeTeamRushingStats);
router.route("/opponents").get(getOpponentRushingStats);

export default router;
