import { Router } from "express";
import {
  coaches,
  createCoach,
  deleteCoache,
} from "../../controllers/MyTeam/coachesController.js";
import { protect, checkAdminOrCoach } from "../../middleware/auth.js";
const router = Router();

router
  .route("/")
  .get(protect, checkAdminOrCoach, coaches)
  .post(protect, checkAdminOrCoach, createCoach);
router.route("/:id").delete(protect, checkAdminOrCoach, deleteCoache);

export default router;
