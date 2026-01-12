import { Router } from "express";
import {
  kickOff,
  getHomeTeamKickOffStats,
  getOpponentKickOffStats,
} from "../../controllers/TeamStats/KickOffController.js";
import { protect, checkAdminOrCoach } from "../../middleware/auth.js";
const router = Router();

router.use(protect);
router.use(checkAdminOrCoach);

router.route("/").get(kickOff);
router.route("/home").get(getHomeTeamKickOffStats);
router.route("/opponents").get(getOpponentKickOffStats);

export default router;
