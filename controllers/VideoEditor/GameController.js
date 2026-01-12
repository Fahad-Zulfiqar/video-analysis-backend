import asyncHandler from "../../middleware/async.js";
import Game from "../../models/Games.js";
import Season from "../../models/Seasons.js";

// List all games, or by seasonId
export const getGames = asyncHandler(async (req, res) => {
  const { seasonId } = req.query;
  const query = seasonId ? { season: seasonId } : {};
  const games = await Game.find(query).populate("videos").populate("season");
  res.json(games);
});

// Get single game by ID
export const getGameById = asyncHandler(async (req, res) => {
  const game = await Game.findById(req.params.id)
    .populate("videos")
    .populate("season");
  if (!game) return res.status(404).json({ message: "Game not found" });
  res.json(game);
});

// Create new game
export const createGame = asyncHandler(async (req, res) => {
  const { opponent, location, date, time, seasonName, eventInfo, folder } =
    req.body;

  try {
    let season;

    // Check if season exists, if not create it
    if (seasonName) {
      season = await Season.findOne({ name: seasonName });

      if (!season) {
        season = await Season.create({ name: seasonName });
        console.log(`New season created: ${seasonName}`);
      }
    } else {
      return res.status(400).json({
        success: false,
        message: "Season name is required",
      });
    }

    // Create the game with the season ID
    const game = await Game.create({
      opponent,
      location,
      date,
      time,
      season: season._id,
      eventInfo,
      folder,
      videos: [],
    });

    // Populate season info before returning
    const populatedGame = await Game.findById(game._id).populate("season");

    res.status(201).json({
      success: true,
      message:
        season.isNew === false
          ? "Game created with existing season"
          : "Game created with new season",
      data: populatedGame,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating game",
      error: error.message,
    });
  }
});
// export const createGame = asyncHandler(async (req, res) => {
//   const game = await Game.create(req.body);
//   res.status(201).json(game);
// });

// Update a game
export const updateGame = asyncHandler(async (req, res) => {
  const game = await Game.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!game) return res.status(404).json({ message: "Game not found" });
  res.json(game);
});

// Delete a game
export const deleteGame = asyncHandler(async (req, res) => {
  const game = await Game.findByIdAndDelete(req.params.id);
  if (!game) return res.status(404).json({ message: "Game not found" });
  res.json({ message: "Game deleted" });
});

// Move games to a new season or folder
export const moveGames = asyncHandler(async (req, res) => {
  const { gameIds, targetSeasonId, targetFolder } = req.body; // Expect array of game IDs, target season ID, optional target folder
  if (!gameIds || !targetSeasonId) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const updatedGames = await Game.updateMany(
    { _id: { $in: gameIds } },
    { $set: { season: targetSeasonId, folder: targetFolder || undefined } }
  );

  if (updatedGames.matchedCount === 0) {
    return res.status(404).json({ message: "No games found to move" });
  }

  res.json({
    message: "Games moved successfully",
    count: updatedGames.modifiedCount,
  });
});

// Copy games to a new season or folder (duplicates them)
export const copyGames = asyncHandler(async (req, res) => {
  const { gameIds, targetSeasonId, targetFolder } = req.body;
  if (!gameIds || !targetSeasonId) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const gamesToCopy = await Game.find({ _id: { $in: gameIds } });
  if (gamesToCopy.length === 0) {
    return res.status(404).json({ message: "No games found to copy" });
  }

  const copiedGames = await Promise.all(
    gamesToCopy.map(async (game) => {
      const newGame = new Game({
        ...game.toObject(),
        _id: undefined, // New ID
        season: targetSeasonId,
        folder: targetFolder || game.folder,
      });
      return newGame.save();
    })
  );

  res.json({ message: "Games copied successfully", copiedGames });
});
