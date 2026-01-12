import { Router } from "express";
import {
  getHomeTeamReceivingStats,
  getOpponentReceivingStats,
  receiving,
} from "../../controllers/TeamStats/ReceivingController.js";
import { protect, checkAdminOrCoach } from "../../middleware/auth.js";
const router = Router();

router.use(protect);
router.use(checkAdminOrCoach);

router.route("/").get(receiving);
router.route("/home").get(getHomeTeamReceivingStats);
router.route("/opponents").get(getOpponentReceivingStats);

export default router;
