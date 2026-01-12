import { Router } from "express";
import {
  parents,
  createParent,
  deleteParent,
} from "../../controllers/MyTeam/parentsController.js";
import { protect, checkAdminOrCoach } from "../../middleware/auth.js";
const router = Router();

router
  .route("/")
  .get(protect, checkAdminOrCoach, parents)
  .post(protect, checkAdminOrCoach, createParent);
router.route("/:id").delete(protect, checkAdminOrCoach, deleteParent);

export default router;
