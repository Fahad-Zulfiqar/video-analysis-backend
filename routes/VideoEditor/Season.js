import { Router } from "express";
import {
  getSeasons,
  getSeasonById,
  createSeason,
  updateSeason,
  deleteSeason,
  getSeasonsWithGames,
} from "../../controllers/VideoEditor/SeasonController.js";
const router = Router();

router.route("/").get(getSeasons).post(createSeason);
router.route("/with-games").get(getSeasonsWithGames);
router.route("/:id").get(getSeasonById).put(updateSeason).delete(deleteSeason);

export default router;
