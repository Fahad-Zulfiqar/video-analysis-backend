export const trackUserActivity = async (req, res, next) => {
  try {
    if (req.user && req.user.id) {
      const userId = req.user.id;

      // Update last activity time for active session
      if (activeSessions.has(userId)) {
        activeSessions.get(userId).lastActivity = new Date();
      }
    }
    next();
  } catch (error) {
    console.error("Error tracking user activity:", error);
    next();
  }
};

// Cleanup inactive sessions
export const cleanupInactiveSessions = async () => {
  const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);

  for (const [userId, session] of activeSessions.entries()) {
    if (session.lastActivity < fiveMinutesAgo) {
      await endUserSession(userId);
    }
  }
};
