import asyncHandler from "../../middleware/async.js";
import Coaches from "../../models/Coaches.js";

//@desc Fetch all coaches
//@route GET /api/coaches
//@access private/Admin/Coach
const coaches = asyncHandler(async (req, res) => {
  const coaches = await Coaches.find({});
  if (coaches) {
    return res.json({ success: true, coaches });
  } else {
    res.status(404);
    throw new Error("Coaches not found");
  }
});

//@desc    create coach
//@route   POST /api/coaches
//@access  Private/Admin/Coach
const createCoach = asyncHandler(async (req, res) => {
  const newCoach = await Coaches.create(req.body);

  res.status(200).json({ success: true, coaches: newCoach });
});

//@desc delete coache
//@route DELETE /api/coaches/:id
//@access private/Admin/Coach
const deleteCoache = asyncHandler(async (req, res) => {
  const coache = await Coaches.findById(req.params.id);

  if (coache) {
    await Coaches.deleteOne({ _id: coache._id });
    res.status(200).json({ message: "Coache deleted" });
  } else {
    res.status(404);
    throw new Error("Coache not found ");
  }
});

export { coaches, createCoach, deleteCoache };
