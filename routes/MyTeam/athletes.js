import { Router } from "express";
import {
  athletes,
  createAthlete,
  deleteAthlete,
} from "../../controllers/MyTeam/athletesController.js";
import { protect, checkAdminOrCoach } from "../../middleware/auth.js";
const router = Router();

router
  .route("/")
  .get(protect, checkAdminOrCoach, athletes)
  .post(protect, checkAdminOrCoach, createAthlete);
router.route("/:id").delete(protect, checkAdminOrCoach, deleteAthlete);

export default router;
