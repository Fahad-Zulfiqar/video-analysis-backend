import User from "../models/User.js";
import Team from "../models/Team.js";
import Athletes from "../models/Athletes.js";
import Coaches from "../models/Coaches.js";
import Parents from "../models/Parents.js";

// Helper function to get the right model based on role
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

// In-memory session store
const activeSessions = new Map();

// Start user session
export const startUserSession = (userId, userRole) => {
  activeSessions.set(userId, {
    startTime: new Date(),
    lastActivity: new Date(),
    role: userRole,
  });
};

// End user session and update viewing time
export const endUserSession = async (userId) => {
  const session = activeSessions.get(userId);
  if (session) {
    try {
      const Model = getModelByRole(session.role);
      const user = await Model.findById(userId);

      if (user) {
        const sessionDuration = (new Date() - session.startTime) / 1000; // in seconds
        user.viewingTime = (user.viewingTime || 0) + sessionDuration;
        await user.save();
      }

      activeSessions.delete(userId);
      return sessionDuration;
    } catch (error) {
      console.error("Error ending user session:", error);
      activeSessions.delete(userId);
    }
  }
};

// Update last login
export const updateLastLogin = async (userId, userRole) => {
  try {
    const Model = getModelByRole(userRole);
    await Model.findByIdAndUpdate(userId, {
      lastLogin: new Date(),
    });
  } catch (error) {
    console.error("Error updating last login:", error);
  }
};

// Format viewing time from seconds to readable format
export const formatViewingTime = (seconds) => {
  if (!seconds || seconds === 0) return "0m";

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  let formattedTime = "";

  if (hours > 0) {
    formattedTime += `${hours}h `;
  }
  if (minutes > 0) {
    formattedTime += `${minutes}m `;
  }
  if (remainingSeconds > 0 && hours === 0) {
    formattedTime += `${remainingSeconds}s`;
  }

  return formattedTime.trim() || "0m";
};

// Format user data for display
export const formatUserForDisplay = (user) => {
  const displayName =
    user.name || `${user.firstName || ""} ${user.lastName || ""}`.trim();

  return {
    id: user._id,
    name: displayName,
    email: user.email,
    role: user.role,
    jersey: user.jersey || null,
    viewingTime: formatViewingTime(user.viewingTime || 0),
    lastLogin: user.lastLogin,
    expDate: user.expDate,
    isActive: user.isActive,
  };
};

// Get activity stats by role
export const getActivityStatsByRole = async (role) => {
  try {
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
    };

    const users = await Model.find({ isActive: true }, selectFields).sort({
      lastLogin: -1,
    });

    return users.map(formatUserForDisplay);
  } catch (error) {
    console.error(`Error getting activity stats for ${role}:`, error);
    return [];
  }
};

// Get all activity stats for admin
export const getAllActivityStats = async () => {
  try {
    const [teams, athletes, coaches, parents, players] = await Promise.all([
      getActivityStatsByRole("team"),
      getActivityStatsByRole("athlete"),
      getActivityStatsByRole("coach"),
      getActivityStatsByRole("parent"),
      getActivityStatsByRole("player"),
    ]);

    return {
      teams,
      athletes,
      coaches,
      parents,
      players,
      totalUsers:
        teams.length +
        athletes.length +
        coaches.length +
        parents.length +
        players.length,
    };
  } catch (error) {
    console.error("Error getting all activity stats:", error);
    return {};
  }
};
