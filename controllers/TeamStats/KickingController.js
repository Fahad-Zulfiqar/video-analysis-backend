import asyncHandler from "../../middleware/async.js";
import KickingStats from "../../models/TeamStats/KickingStats.js";

//@desc Fetch all Kicking Stats
//@route GET /api/kickings
//@access private/Admin/Coach
const getAllKickingStats = asyncHandler(async (req, res) => {
  const { game, isOpponent } = req.query;

  let filter = {};
  if (game) filter.Game = game;
  if (isOpponent !== undefined) filter.isOpponent = isOpponent === "true";

  const kickings = await KickingStats.find(filter).sort({ Jersey: 1 });

  if (kickings) {
    return res.json({
      success: true,
      count: kickings.length,
      kickings,
    });
  } else {
    res.status(404);
    throw new Error("Kicking stats not found");
  }
});

//@desc Fetch home team Kicking Stats (Balingen Bucks)
//@route GET /api/kickings/home
//@access private/Admin/Coach
const getHomeTeamKickingStats = asyncHandler(async (req, res) => {
  const { game } = req.query;

  let filter = { isOpponent: false };
  if (game) filter.Game = game;

  const kicking = await KickingStats.find(filter).sort({ Jersey: 1 });

  if (kicking) {
    return res.json({
      success: true,
      count: kicking.length,
      kicking,
    });
  } else {
    res.status(404);
    throw new Error("Home team kicking stats not found");
  }
});

//@desc Fetch opponent KickOff Stats
//@route GET /api/kickOffs/opponents
//@access private/Admin/Coach
const getOpponentKickingStats = asyncHandler(async (req, res) => {
  const { game } = req.query;

  let filter = { isOpponent: true };
  if (game) filter.Game = game;

  const kicking = await KickingStats.find(filter).sort({ Jersey: 1 });

  if (kicking) {
    return res.json({
      success: true,
      count: kicking.length,
      kicking,
    });
  } else {
    res.status(404);
    throw new Error("Opponent kicking stats not found");
  }
});

export {
  getAllKickingStats as kicking,
  getHomeTeamKickingStats,
  getOpponentKickingStats,
};
