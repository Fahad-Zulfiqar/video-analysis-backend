import asyncHandler from "../../middleware/async.js";
import Team from "../../models/Team.js";

//@desc Fetch all teams
//@route GET /api/teams
//@access private/Admin/Coach
const teams = asyncHandler(async (req, res) => {
  const { role, season } = req.query;

  let teams;
  if (role && season) {
    teams = await Team.find({ role, season });
  } else if (role) {
    teams = await Team.find({ role });
  } else if (season) {
    teams = await Team.find({ season });
  } else {
    teams = await Team.find({});
  }

  // const teams = await Team.find({});
  if (teams) {
    return res.json({ success: true, teams });
  } else {
    res.status(404);
    throw new Error("Teams not found");
  }
});

//@desc    create team
//@route   POST /api/teams
//@access  Private/Admin/Coach
const createTeam = asyncHandler(async (req, res) => {
  const newTeam = await Team.create(req.body);

  res.status(200).json({ success: true, teams: newTeam });
});

//@desc delete team
//@route DELETE /api/teams/:id
//@access private/Admin/Coach
const deleteTeam = asyncHandler(async (req, res) => {
  const team = await Team.findById(req.params.id);

  if (team) {
    await Team.deleteOne({ _id: team._id });
    res.status(200).json({ message: "Team deleted" });
  } else {
    res.status(404);
    throw new Error("Team not found ");
  }
});

export { teams, createTeam, deleteTeam };
