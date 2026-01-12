import { Router } from "express";
import { teamsTotal } from "../../controllers/TeamStats/TeamTotalController.js";
import { protect, checkAdminOrCoach } from "../../middleware/auth.js";
const router = Router();

router.route("/").get(protect, checkAdminOrCoach, teamsTotal);

export default router;
