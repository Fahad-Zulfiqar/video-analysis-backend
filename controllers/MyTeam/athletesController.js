import asyncHandler from "../../middleware/async.js";
import Athletes from "../../models/Athletes.js";

//@desc Fetch all athletes
//@route GET /api/athletes
//@access private/Admin/Coach
const athletes = asyncHandler(async (req, res) => {
  const athletes = await Athletes.find({});
  if (athletes) {
    return res.json({ success: true, athletes });
  } else {
    res.status(404);
    throw new Error("Athletes not found");
  }
});

//@desc    create athlete
//@route   POST /api/athlete
//@access  Private/Admin/Coach
const createAthlete = asyncHandler(async (req, res) => {
  const newAthlete = await Athletes.create(req.body);

  res.status(200).json({ success: true, athletes: newAthlete });
});

//@desc delete an athlete
//@route DELETE /api/athletes/:id
//@access private/Admin/Coach
const deleteAthlete = asyncHandler(async (req, res) => {
  const athlete = await Athletes.findById(req.params.id);

  if (athlete) {
    await Athletes.deleteOne({ _id: athlete._id });
    res.status(200).json({ message: "Athlete deleted" });
  } else {
    res.status(404);
    throw new Error("Athlete not found ");
  }
});

export { athletes, createAthlete, deleteAthlete };
