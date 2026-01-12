// export const getDashboardStats = async (req, res) => {
//   try {
//     const userRole = req.user.role;
//     let stats = {};

//     if (userRole === "admin") {
//       stats = await getAllActivityStats();
//     } else if (userRole === "coach") {
//       const [players, teams, athletes] = await Promise.all([
//         getActivityStatsByRole("player"),
//         getActivityStatsByRole("team"),
//         getActivityStatsByRole("athlete"),
//       ]);

//       stats = { players, teams, athletes };
//     } else if (userRole === "player") {
//       const user = await User.findById(req.user.id);
//       stats = { personalStats: formatUserForDisplay(user) };
//     }

//     res.status(200).json({
//       success: true,
//       data: stats,
//     });
//   } catch (error) {
//     console.error("Dashboard stats error:", error);
//     res.status(500).json({
//       success: false,
//       error: "Server error",
//     });
//   }
// };

// export const getUsersByRole = async (req, res) => {
//   try {
//     const { role } = req.params;
//     const userRole = req.user.role;

//     // Check permissions
//     if (userRole !== "admin" && userRole !== "coach") {
//       return res.status(403).json({
//         success: false,
//         error: "Not authorized to view this data",
//       });
//     }

//     const users = await getActivityStatsByRole(role);

//     res.status(200).json({
//       success: true,
//       data: users,
//     });
//   } catch (error) {
//     console.error("Get users by role error:", error);
//     res.status(500).json({
//       success: false,
//       error: "Server error",
//     });
//   }
// };

// controllers/dashboardController.js
import asyncHandler from "../middleware/async.js";
import User from "../models/User.js";
import Team from "../models/Team.js";
import Athletes from "../models/Athletes.js";
import Coaches from "../models/Coaches.js";
import Parents from "../models/Parents.js";
import {
  getActivityStatsByRole,
  getAllActivityStats as getAllStats,
  formatViewingTime,
  formatUserForDisplay,
} from "./activityController.js";

// Helper function to get model by role
const getModelByRole = (role) => {
  switch (role.toLowerCase()) {
    case "team":
      return Team;
    case "athlete":
      return Athletes;
    case "coach":
      return Coaches;
    case "parent":
      return Parents;
    case "player":
    case "admin":
      return User;
    default:
      throw new Error("Invalid role");
  }
};

// @desc    Get dashboard statistics (Your original function)
// @route   GET /api/v1/dashboard/stats
// @access  Private
export const getDashboardStats = async (req, res) => {
  try {
    const userRole = req.user.role;
    let stats = {};

    if (userRole === "admin") {
      stats = await getAllStats();
    } else if (userRole === "coach") {
      const [players, teams, athletes] = await Promise.all([
        getActivityStatsByRole("player"),
        getActivityStatsByRole("team"),
        getActivityStatsByRole("athlete"),
      ]);

      stats = { players, teams, athletes };
    } else if (userRole === "player") {
      const user = await User.findById(req.user.id);
      stats = { personalStats: formatUserForDisplay(user) };
    }

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    res.status(500).json({
      success: false,
      error: "Server error",
    });
  }
};

// @desc    Get users by role (Your original function - updated)
// @route   GET /api/v1/dashboard/users/:role
// @access  Private
export const getUsersByRole = async (req, res) => {
  try {
    const { role } = req.params;
    const userRole = req.user.role;

    // Check permissions
    if (userRole !== "admin" && userRole !== "coach") {
      return res.status(403).json({
        success: false,
        error: "Not authorized to view this data",
      });
    }

    const users = await getActivityStatsByRole(role);

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    console.error("Get users by role error:", error);
    res.status(500).json({
      success: false,
      error: "Server error",
    });
  }
};

// @desc    Get specific role users (New function for direct model access)
// @route   GET /api/v1/dashboard/users/direct/:role
// @access  Private
export const getDirectUsersByRole = asyncHandler(async (req, res) => {
  const { role } = req.params;
  const Model = getModelByRole(role);

  const selectFields = {
    firstName: 1,
    lastName: 1,
    name: 1, // for User model
    email: 1,
    jersey: 1,
    viewingTime: 1,
    lastLogin: 1,
    expDate: 1,
    isActive: 1,
    role: 1,
    createdAt: 1,
  };

  const users = await Model.find({}, selectFields).sort({ createdAt: -1 });

  const formattedUsers = users.map(formatUserForDisplay);

  res.status(200).json({
    success: true,
    count: users.length,
    data: formattedUsers,
  });
});
// @route   GET /api/v1/dashboard/users/all
// @access  Private (Admin)
export const getAllUsers = asyncHandler(async (req, res) => {
  const [teams, athletes, coaches, parents, players] = await Promise.all([
    getUsersFromModel(Team, "team"),
    getUsersFromModel(Athletes, "athlete"),
    getUsersFromModel(Coaches, "coach"),
    getUsersFromModel(Parents, "parent"),
    getUsersFromModel(User, "player"),
  ]);

  const allUsers = [...teams, ...athletes, ...coaches, ...parents, ...players];

  res.status(200).json({
    success: true,
    count: allUsers.length,
    data: {
      teams: teams.length,
      athletes: athletes.length,
      coaches: coaches.length,
      parents: parents.length,
      players: players.length,
      users: allUsers,
    },
  });
});

// Helper function to get users from a specific model
const getUsersFromModel = async (Model, role) => {
  const selectFields = {
    firstName: 1,
    lastName: 1,
    name: 1,
    email: 1,
    jersey: 1,
    viewingTime: 1,
    lastLogin: 1,
    expDate: 1,
    isActive: 1,
    role: 1,
    createdAt: 1,
  };

  const users = await Model.find({}, selectFields).sort({ createdAt: -1 });
  return users.map((user) => ({
    ...formatUserForDisplay(user),
    userType: role,
  }));
};

// @desc    Get activity statistics for all roles
// @route   GET /api/v1/dashboard/activity/stats
// @access  Private (Admin)
export const getAllActivityStats = asyncHandler(async (req, res) => {
  const stats = await getAllStats();

  res.status(200).json({
    success: true,
    data: stats,
  });
});

// @desc    Get activity statistics for specific role
// @route   GET /api/v1/dashboard/activity/:role
// @access  Private
export const getUserActivityStats = asyncHandler(async (req, res) => {
  const { role } = req.params;

  if (
    !["team", "athlete", "coach", "parent", "player"].includes(
      role.toLowerCase()
    )
  ) {
    res.status(400);
    throw new Error("Invalid role specified");
  }

  const stats = await getActivityStatsByRole(role);

  res.status(200).json({
    success: true,
    count: stats.length,
    data: stats,
  });
});

// @desc    Update user active status
// @route   PUT /api/v1/dashboard/users/:id/status
// @access  Private (Admin)
export const updateUserStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { isActive, userType } = req.body;

  if (!userType) {
    res.status(400);
    throw new Error("User type is required");
  }

  const Model = getModelByRole(userType);

  const user = await Model.findByIdAndUpdate(
    id,
    { isActive },
    { new: true, runValidators: true }
  );

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  res.status(200).json({
    success: true,
    data: formatUserForDisplay(user),
  });
});
