// import { Router } from "express";
// import { passing } from "../../controllers/TeamStats/PassingController.js";
// import { protect, checkAdminOrCoach } from "../../middleware/auth.js";
// const router = Router();

// router.route("/").get(protect, checkAdminOrCoach, passing);

// export default router;

import { Router } from "express";
import {
  passing,
  getHomeTeamPassingStats,
  getOpponentPassingStats,
} from "../../controllers/TeamStats/PassingController.js";
import { protect, checkAdminOrCoach } from "../../middleware/auth.js";

const router = Router();


router.use(protect);
router.use(checkAdminOrCoach);

// GET routes
router.get("/", passing); // Get all passing stats with optional filters (?game=1&isOpponent=true)
router.get("/home", getHomeTeamPassingStats); // Get home team stats (Balingen Bucks)
router.get("/opponents", getOpponentPassingStats); // Get opponent stats

export default router;
