

import asyncHandler from "../../middleware/async.js";
import ReceivingStats from "../../models/TeamStats/ReceivingStats.js";

//@desc Fetch all ReceivingStats
//@route GET /api/receivings
//@access private/Admin/Coach
const getAllReceivingStats = asyncHandler(async (req, res) => {
  const { game, isOpponent } = req.query;

  let filter = {};
  if (game) filter.Game = game;
  if (isOpponent !== undefined) filter.isOpponent = isOpponent === "true";

  const receiving = await ReceivingStats.find(filter).sort({ Jersey: 1 });

  if (receiving) {
    return res.json({
      success: true,
      count: receiving.length,
      receiving,
    });
  } else {
    res.status(404);
    throw new Error("Receiving stats not found");
  }
});

//@desc Fetch home team Receiving Stats (Balingen Bucks)
//@route GET /api/receivings/home
//@access private/Admin/Coach
const getHomeTeamReceivingStats = asyncHandler(async (req, res) => {
  const { game } = req.query;

  let filter = { isOpponent: false };
  if (game) filter.Game = game;

  const receiving = await ReceivingStats.find(filter).sort({ Jersey: 1 });

  if (receiving) {
    return res.json({
      success: true,
      count: receiving.length,
      receiving,
    });
  } else {
    res.status(404);
    throw new Error("Home team receiving stats not found");
  }
});

//@desc Fetch opponent Receiving Stats
//@route GET /api/receivings/opponents
//@access private/Admin/Coach
const getOpponentReceivingStats = asyncHandler(async (req, res) => {
  const { game } = req.query;

  let filter = { isOpponent: true };
  if (game) filter.Game = game;

  const receiving = await ReceivingStats.find(filter).sort({ Jersey: 1 });

  if (receiving) {
    return res.json({
      success: true,
      count: receiving.length,
      receiving,
    });
  } else {
    res.status(404);
    throw new Error("Opponent receiving stats not found");
  }
});

export {
  getAllReceivingStats as receiving,
  getHomeTeamReceivingStats,
  getOpponentReceivingStats,
};

