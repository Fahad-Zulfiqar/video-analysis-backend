import asyncHandler from "../../middleware/async.js";
import BlockingStats from "../../models/TeamStats/BlockingStats.js";

//@desc Fetch all Blocking Stats
//@route GET /api/blockings
//@access private/Admin/Coach
const getAllBlockingStats = asyncHandler(async (req, res) => {
  const { game, isOpponent } = req.query;

  let filter = {};
  if (game) filter.Game = game;
  if (isOpponent !== undefined) filter.isOpponent = isOpponent === "true";

  const blocking = await BlockingStats.find(filter).sort({ Jersey: 1 });

  if (blocking) {
    return res.json({
      success: true,
      count: blocking.length,
      blocking,
    });
  } else {
    res.status(404);
    throw new Error("Blocking stats not found");
  }
});

//@desc Fetch home team Blocking Stats (Balingen Bucks)
//@route GET /api/blockings/home
//@access private/Admin/Coach
const getHomeTeamBlockingStats = asyncHandler(async (req, res) => {
  const { game } = req.query;

  let filter = { isOpponent: false };
  if (game) filter.Game = game;

  const blocking = await BlockingStats.find(filter).sort({ Jersey: 1 });

  if (blocking) {
    return res.json({
      success: true,
      count: blocking.length,
      blocking,
    });
  } else {
    res.status(404);
    throw new Error("Home team blocking stats not found");
  }
});

//@desc Fetch opponent Blocking Stats
//@route GET /api/defenses/opponents
//@access private/Admin/Coach
const getOpponentBlockingStats = asyncHandler(async (req, res) => {
  const { game } = req.query;

  let filter = { isOpponent: true };
  if (game) filter.Game = game;

  const blocking = await BlockingStats.find(filter).sort({ Jersey: 1 });

  if (blocking) {
    return res.json({
      success: true,
      count: blocking.length,
      blocking,
    });
  } else {
    res.status(404);
    throw new Error("Opponent blocking stats not found");
  }
});

export {
  getAllBlockingStats as blocking,
  getHomeTeamBlockingStats,
  getOpponentBlockingStats,
};
