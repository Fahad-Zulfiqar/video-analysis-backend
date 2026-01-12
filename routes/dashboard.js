import express from "express";
import { protect, authorize } from "../middleware/auth.js";
import {
  getDashboardStats,
  getUsersByRole,
  getDirectUsersByRole,
  getAllUsers,
  getUserActivityStats,
  getAllActivityStats,
  updateUserStatus,
} from "../controllers/dashboardController.js";

const router = express.Router();

// Apply authentication middleware to all routes
router.use(protect);

router.get("/stats", getDashboardStats);

router.get("/users/:role", getUsersByRole);

router.get(
  "/users/direct/:role",
  authorize("admin", "coach"),
  getDirectUsersByRole
);

router.get("/users/team", authorize("admin", "coach"), (req, res, next) => {
  req.params.role = "team";
  getDirectUsersByRole(req, res, next);
});

router.get("/users/athlete", authorize("admin", "coach"), (req, res, next) => {
  req.params.role = "athlete";
  getDirectUsersByRole(req, res, next);
});

router.get("/users/coach", authorize("admin"), (req, res, next) => {
  req.params.role = "coach";
  getDirectUsersByRole(req, res, next);
});

router.get("/users/parent", authorize("admin", "coach"), (req, res, next) => {
  req.params.role = "parent";
  getDirectUsersByRole(req, res, next);
});

router.get("/users/player", authorize("admin"), (req, res, next) => {
  req.params.role = "player";
  getDirectUsersByRole(req, res, next);
});

router.get("/users/all", authorize("admin"), getAllUsers);

router.get("/activity/stats", authorize("admin"), getAllActivityStats);

router.get(
  "/activity/:role",
  authorize("admin", "coach"),
  getUserActivityStats
);

router.put("/users/:id/status", authorize("admin"), updateUserStatus);

export default router;
