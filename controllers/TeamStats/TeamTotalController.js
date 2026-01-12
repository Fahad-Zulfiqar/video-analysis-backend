import asyncHandler from "../../middleware/async.js";
import TeamTotalStats from "../../models/TeamStats/TeamTotalStats.js";

//@desc Fetch teamTotal
//@route GET /api/teamsTotal
//@access private/Admin/Coach
const teamsTotal = asyncHandler(async (req, res) => {
  const teamsTotal = await TeamTotalStats.find({});

  if (teamsTotal) {
    return res.json({ success: true, teamsTotal });
  } else {
    res.status(404);
    throw new Error("Teams Total not found");
  }
});

export { teamsTotal };
