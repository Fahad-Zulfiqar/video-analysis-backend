import { Router } from "express";
import {
  kicking,
  getHomeTeamKickingStats,
  getOpponentKickingStats,
} from "../../controllers/TeamStats/KickingController.js";
import { protect, checkAdminOrCoach } from "../../middleware/auth.js";
const router = Router();

router.use(protect);
router.use(checkAdminOrCoach);

router.route("/").get(kicking);
router.route("/home").get(getHomeTeamKickingStats);
router.route("/opponents").get(getOpponentKickingStats);

export default router;
