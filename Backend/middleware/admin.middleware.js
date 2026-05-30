import User from "../model/user.model.js";

export const requireAdmin = async (req, res, next) => {
  try {
    const userId = req.headers["x-user-id"];
    if (!userId) {
      return res.status(401).json({ message: "Missing user identity" });
    }

    const user = await User.findById(userId).select("_id email role");
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const isAdmin = user.role === "admin" || (adminEmail && user.email === adminEmail);
    if (!isAdmin) {
      return res.status(403).json({ message: "Only admin can upload PDFs" });
    }

    req.user = user;
    return next();
  } catch (err) {
    console.error("Admin middleware error:", err);
    return res.status(500).json({ message: "Failed to authorize admin user" });
  }
};
