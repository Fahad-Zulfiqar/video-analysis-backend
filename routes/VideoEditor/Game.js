import { Router } from "express";
import {
  getGames,
  getGameById,
  createGame,
  updateGame,
  deleteGame,
  moveGames,
  copyGames,
} from "../../controllers/VideoEditor/GameController.js";
const router = Router();

router.route("/").get(getGames).post(createGame);
router.route("/:id").get(getGameById).delete(deleteGame).put(updateGame);
router.route("/move").post(moveGames);
router.route("/copy").post(copyGames);

export default router;
