import asyncHandler from "../../middleware/async.js";
import KickOffStats from "../../models/TeamStats/KickOffStats.js";

//@desc Fetch all KickOff Stats
//@route GET /api/kickOffs
//@access private/Admin/Coach
const getAllKickOffStats = asyncHandler(async (req, res) => {
  const { game, isOpponent } = req.query;

  let filter = {};
  if (game) filter.Game = game;
  if (isOpponent !== undefined) filter.isOpponent = isOpponent === "true";

  const kickOff = await KickOffStats.find(filter).sort({ Jersey: 1 });

  if (kickOff) {
    return res.json({
      success: true,
      count: kickOff.length,
      kickOff,
    });
  } else {
    res.status(404);
    throw new Error("KickOffs stats not found");
  }
});

//@desc Fetch home team KickOff Stats (Balingen Bucks)
//@route GET /api/kickOffs/home
//@access private/Admin/Coach
const getHomeTeamKickOffStats = asyncHandler(async (req, res) => {
  const { game } = req.query;

  let filter = { isOpponent: false };
  if (game) filter.Game = game;

  const kickOff = await KickOffStats.find(filter).sort({ Jersey: 1 });

  if (kickOff) {
    return res.json({
      success: true,
      count: kickOff.length,
      kickOff,
    });
  } else {
    res.status(404);
    throw new Error("Home team kickOffs stats not found");
  }
});

//@desc Fetch opponent KickOff Stats
//@route GET /api/kickOffs/opponents
//@access private/Admin/Coach
const getOpponentKickOffStats = asyncHandler(async (req, res) => {
  const { game } = req.query;

  let filter = { isOpponent: true };
  if (game) filter.Game = game;

  const kickOff = await KickOffStats.find(filter).sort({ Jersey: 1 });

  if (kickOff) {
    return res.json({
      success: true,
      count: kickOff.length,
      kickOff,
    });
  } else {
    res.status(404);
    throw new Error("Opponent kickOffs stats not found");
  }
});

export {
  getAllKickOffStats as kickOff,
  getHomeTeamKickOffStats,
  getOpponentKickOffStats,
};
