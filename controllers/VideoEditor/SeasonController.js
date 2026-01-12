import asyncHandler from "../../middleware/async.js";
import Season from "../../models/Seasons.js";
import Game from "../../models/Games.js";

// List all active seasons
export const getSeasons = asyncHandler(async (req, res) => {
  let query = req.query;
  if (req.query) {
    query = await Season.find(req.query);
  } else {
    query = await Season.find({}).sort({ name: -1 });
  }
  const seasons = query;
  res.json(seasons);
});

// Get single season by ID
export const getSeasonById = asyncHandler(async (req, res) => {
  const season = await Season.findById(req.params.id);
  if (!season) return res.status(404).json({ message: "Season not found" });
  res.json(season);
});

// Create a season
export const createSeason = asyncHandler(async (req, res) => {
  const season = await Season.create(req.body);
  res.status(201).json(season);
});

// Update a season
export const updateSeason = asyncHandler(async (req, res) => {
  const season = await Season.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!season) return res.status(404).json({ message: "Season not found" });
  res.json(season);
});

// Delete a season
export const deleteSeason = asyncHandler(async (req, res) => {
  const season = await Season.findById(req.params.id);
  if (!season) return res.status(404).json({ message: "Season not found" });

  // Cascade delete games under this season
  await Game.deleteMany({ season: season._id });

  await season.remove();
  res.json({ message: "Season and associated games deleted" });
});
// export const deleteSeason = asyncHandler(async (req, res) => {
//   const season = await Season.findByIdAndDelete(req.params.id);
//   if (!season) return res.status(404).json({ message: "Season not found" });
//   res.json({ message: "Season deleted" });
// });

export const getSeasonsWithGames = asyncHandler(async (req, res) => {
  try {
    const { seasonId, page = 1, limit = 10 } = req.query; 

    let seasonsQuery = Season.find();
    if (seasonId) seasonsQuery = seasonsQuery.where({ _id: seasonId });

    // Execute the query with sort
    const seasons = await seasonsQuery.sort({ name: -1 }).exec(); // Added .exec() to execute

    if (!seasons || seasons.length === 0) {
      return res.status(404).json({ message: "No seasons found" });
    }

    const result = await Promise.all(
      seasons.map(async (season) => {
        const gamesQuery = Game.find({ season: season._id })
          .populate("videos")
          .sort({ date: -1 }); // Sort games by date descending

        const totalGames = await Game.countDocuments({
          season: season._id,
        }).exec(); // Execute count

        // Pagination for games in this season
        const paginatedGames = await gamesQuery
          .skip((Number(page) - 1) * Number(limit))
          .limit(Number(limit))
          .exec(); // Execute paginated query

        return {
          ...season.toObject(),
          games: paginatedGames,
          totalGames,
          currentPage: Number(page),
          totalPages: Math.ceil(totalGames / Number(limit)),
        };
      })
    );

    res.json(result);
  } catch (error) {
    console.error("Error in getSeasonsWithGames:", error); // Log for debugging
    res.status(500).json({ message: "Server error", error: error.message });
  }
});
