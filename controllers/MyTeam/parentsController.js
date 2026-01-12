import asyncHandler from "../../middleware/async.js";
import Parents from "../../models/Parents.js";

//@desc Fetch all parents
//@route GET /api/parents
//@access private/Admin/Coach
const parents = asyncHandler(async (req, res) => {
  const parents = await Parents.find({});
  if (parents) {
    return res.json({ success: true, parents });
  } else {
    res.status(404);
    throw new Error("Parents not found");
  }
});

//@desc    create parent
//@route   POST /api/parents
//@access  Private/Admin/Coach
const createParent = asyncHandler(async (req, res) => {
  const newParent = await Parents.create(req.body);

  res.status(200).json({ success: true, parents: newParent });
});

//@desc delete parent
//@route DELETE /api/parents/:id
//@access private/Admin/Coach
const deleteParent = asyncHandler(async (req, res) => {
  const parent = await Parents.findById(req.params.id);

  if (parent) {
    await Parents.deleteOne({ _id: parent._id });
    res.status(200).json({ message: "Parent deleted" });
  } else {
    res.status(404);
    throw new Error("Parent not found ");
  }
});

export { parents, createParent, deleteParent };
