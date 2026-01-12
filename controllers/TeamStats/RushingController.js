import asyncHandler from "../../middleware/async.js";
import RushingStats from "../../models/TeamStats/RushingStats.js";

//@desc Fetch all Rushing Stats
//@route GET /api/rushings
//@access private/Admin/Coach
const getAllRushingStats = asyncHandler(async (req, res) => {
  const { game, isOpponent } = req.query;

  let filter = {};
  if (game) filter.Game = game;
  if (isOpponent !== undefined) filter.isOpponent = isOpponent === "true";

  const rushing = await RushingStats.find(filter).sort({ Jersey: 1 });

  if (rushing) {
    return res.json({
      success: true,
      count: rushing.length,
      rushing,
    });
  } else {
    res.status(404);
    throw new Error("Rushing stats not found");
  }
});

//@desc Fetch home team Rushing Stats (Balingen Bucks)
//@route GET /api/rushings/home
//@access private/Admin/Coach
const getHomeTeamRushingStats = asyncHandler(async (req, res) => {
  const { game } = req.query;

  let filter = { isOpponent: false };
  if (game) filter.Game = game;

  const rushing = await RushingStats.find(filter).sort({ Jersey: 1 });

  if (rushing) {
    return res.json({
      success: true,
      count: rushing.length,
      rushing,
    });
  } else {
    res.status(404);
    throw new Error("Home team rushing stats not found");
  }
});

//@desc Fetch opponent Rushing Stats
//@route GET /api/rushings/opponents
//@access private/Admin/Coach
const getOpponentRushingStats = asyncHandler(async (req, res) => {
  const { game } = req.query;

  let filter = { isOpponent: true };
  if (game) filter.Game = game;

  const rushing = await RushingStats.find(filter).sort({ Jersey: 1 });

  if (rushing) {
    return res.json({
      success: true,
      count: rushing.length,
      rushing,
    });
  } else {
    res.status(404);
    throw new Error("Opponent rushing stats not found");
  }
});

export {
  getAllRushingStats as rushing,
  getHomeTeamRushingStats,
  getOpponentRushingStats,
};
