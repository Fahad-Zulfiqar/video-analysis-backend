import { Router } from "express";
import {
  teams,
  createTeam,
  deleteTeam,
} from "../../controllers/MyTeam/teamController.js";
import { protect, checkAdminOrCoach } from "../../middleware/auth.js";
const router = Router();

router
  .route("/")
  .get(protect, checkAdminOrCoach, teams)
  .post(protect, checkAdminOrCoach, createTeam);
router.route("/:id").delete(protect, checkAdminOrCoach, deleteTeam);

export default router;
