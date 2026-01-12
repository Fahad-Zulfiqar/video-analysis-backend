// import asyncHandler from "../../middleware/async.js";
// import PassingStats from "../../models/TeamStats/PassingStats.js";

// //@desc Fetch passings
// //@route GET /api/passings
// //@access private/Admin/Coach
// const passing = asyncHandler(async (req, res) => {
//   const passing = await PassingStats.find({});

//   if (passing) {
//     return res.json({ success: true, passing });
//   } else {
//     res.status(404);
//     throw new Error("Passings not found");
//   }
// });

// export { passing };

import asyncHandler from "../../middleware/async.js";
import PassingStats from "../../models/TeamStats/PassingStats.js";

//@desc Fetch all passing stats
//@route GET /api/passings
//@access private/Admin/Coach
const getAllPassingStats = asyncHandler(async (req, res) => {
  const { game, isOpponent } = req.query;

  let filter = {};
  if (game) filter.Game = game;
  if (isOpponent !== undefined) filter.isOpponent = isOpponent === "true";

  const passing = await PassingStats.find(filter).sort({ Jersey: 1 });

  if (passing) {
    return res.json({
      success: true,
      count: passing.length,
      passing,
    });
  } else {
    res.status(404);
    throw new Error("Passing stats not found");
  }
});

//@desc Fetch home team passing stats (Balingen Bucks)
//@route GET /api/passings/home
//@access private/Admin/Coach
const getHomeTeamPassingStats = asyncHandler(async (req, res) => {
  const { game } = req.query;

  let filter = { isOpponent: false };
  if (game) filter.Game = game;

  const passing = await PassingStats.find(filter).sort({ Jersey: 1 });

  if (passing) {
    return res.json({
      success: true,
      count: passing.length,
      passing,
    });
  } else {
    res.status(404);
    throw new Error("Home team passing stats not found");
  }
});

//@desc Fetch opponent passing stats
//@route GET /api/passings/opponents
//@access private/Admin/Coach
const getOpponentPassingStats = asyncHandler(async (req, res) => {
  const { game } = req.query;

  let filter = { isOpponent: true };
  if (game) filter.Game = game;

  const passing = await PassingStats.find(filter).sort({ Jersey: 1 });

  if (passing) {
    return res.json({
      success: true,
      count: passing.length,
      passing,
    });
  } else {
    res.status(404);
    throw new Error("Opponent passing stats not found");
  }
});

export {
  getAllPassingStats as passing,
  getHomeTeamPassingStats,
  getOpponentPassingStats,
};
