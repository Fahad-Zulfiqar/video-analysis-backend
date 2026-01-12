import { Router } from "express";
import {
  defense,
  getHomeTeamDefenseStats,
  getOpponentDefenseStats,
} from "../../controllers/TeamStats/DefenseController.js";
import { protect, checkAdminOrCoach } from "../../middleware/auth.js";
const router = Router();

router.use(protect);
router.use(checkAdminOrCoach);

router.route("/").get(defense);
router.route("/home").get(getHomeTeamDefenseStats);
router.route("/opponents").get(getOpponentDefenseStats);

export default router;
