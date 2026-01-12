import asyncHandler from "../../middleware/async.js";
import DefenseStats from "../../models/TeamStats/DefenseStats.js";

//@desc Fetch all Defense Stats
//@route GET /api/defenses
//@access private/Admin/Coach
const getAllDefenseStats = asyncHandler(async (req, res) => {
  const { game, isOpponent } = req.query;

  let filter = {};
  if (game) filter.Game = game;
  if (isOpponent !== undefined) filter.isOpponent = isOpponent === "true";

  const defense = await DefenseStats.find(filter).sort({ Jersey: 1 });

  if (defense) {
    return res.json({
      success: true,
      count: defense.length,
      defense,
    });
  } else {
    res.status(404);
    throw new Error("Defenses stats not found");
  }
});

//@desc Fetch home team Defense Stats (Balingen Bucks)
//@route GET /api/defenses/home
//@access private/Admin/Coach
const getHomeTeamDefenseStats = asyncHandler(async (req, res) => {
  const { game } = req.query;

  let filter = { isOpponent: false };
  if (game) filter.Game = game;

  const defense = await DefenseStats.find(filter).sort({ Jersey: 1 });

  if (defense) {
    return res.json({
      success: true,
      count: defense.length,
      defense,
    });
  } else {
    res.status(404);
    throw new Error("Home team defenses stats not found");
  }
});

//@desc Fetch opponent Defense Stats
//@route GET /api/defenses/opponents
//@access private/Admin/Coach
const getOpponentDefenseStats = asyncHandler(async (req, res) => {
  const { game } = req.query;

  let filter = { isOpponent: true };
  if (game) filter.Game = game;

  const defense = await DefenseStats.find(filter).sort({ Jersey: 1 });

  if (defense) {
    return res.json({
      success: true,
      count: defense.length,
      defense,
    });
  } else {
    res.status(404);
    throw new Error("Opponent defenses stats not found");
  }
});

export {
  getAllDefenseStats as defense,
  getHomeTeamDefenseStats,
  getOpponentDefenseStats,
};
