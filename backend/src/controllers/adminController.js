import User from "../models/User.js";
import Book from "../models/bookModel.js";
import Review from "../models/reviewModel.js";

export const getAllUsers = async (req, res) => {
  try {

    // 📌 Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // 📌 Filters
    const { search, role } = req.query;

    let query = {};

    // ❌ exclude deleted users
    query.isDeleted = { $ne: true };

    // 🔍 search by name or email
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    // 🎯 filter by role
    if (role) {
      query.role = role.toUpperCase(); // USER / ADMIN
    }

    // 📦 fetch users
    const users = await User.find(query)
      .select("-password -refreshToken")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    // 📊 total count
    const total = await User.countDocuments(query);

    return res.status(200).json({
      success: true,
      page,
      totalPages: Math.ceil(total / limit),
      totalUsers: total,
      users,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



export const blockUser = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isDeleted) {
      return res.status(400).json({
        success: false,
        message: "User is deleted",
      });
    }

    if (user.isBlocked) {
      return res.status(400).json({
        success: false,
        message: "User already blocked",
      });
    }

    user.isBlocked = true;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "User blocked successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const unblockUser = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (!user.isBlocked) {
      return res.status(400).json({
        success: false,
        message: "User is not blocked",
      });
    }

    user.isBlocked = false;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "User unblocked successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const changeUserRole = async (req, res) => {
  try {
    const userId = req.params.id;
    const { role } = req.body;

    // ✔ validate role input
    const allowedRoles = ["USER", "ADMIN"];

    if (!allowedRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role value",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isDeleted) {
      return res.status(400).json({
        success: false,
        message: "Cannot change role of deleted user",
      });
    }

    // ✔ already same role check
    if (user.role === role) {
      return res.status(400).json({
        success: false,
        message: `User already has role ${role}`,
      });
    }

    // 🔥 SAFETY: prevent removing last admin
    const adminCount = await User.countDocuments({
      role: "ADMIN",
      isDeleted: false,
    });

    if (
      user.role === "ADMIN" &&
      role !== "ADMIN" &&
      adminCount === 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Cannot remove last admin",
      });
    }

    // 🔥 OPTIONAL SAFETY: prevent admin from demoting himself
    if (
      req.user.role === "ADMIN" &&
      req.user.id === userId &&
      role !== "ADMIN" &&
      adminCount === 1
    ) {
      return res.status(400).json({
        success: false,
        message: "You cannot demote yourself as last admin",
      });
    }

    // ✔ update role
    user.role = role;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "User role updated successfully",
      data: {
        id: user._id,
        role: user.role,
      },
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSingleUser = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId).select("-password -refreshToken");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isDeleted) {
      return res.status(400).json({
        success: false,
        message: "User is deleted",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



export const getDashboardStats = async (req, res) => {
  try {
    const [
      totalUsers,
      activeUsers,
      blockedUsers,
      deletedUsers,
      adminCount,
      normalUsers,
      totalBooks,
      activeBooks,
      deletedBooks,
      totalReviews,
    ] = await Promise.all([
      User.countDocuments({}),
      User.countDocuments({
        isDeleted: false,
        isBlocked: false,
      }),
      User.countDocuments({
        isBlocked: true,
        isDeleted: false,
      }),
      User.countDocuments({
        isDeleted: true,
      }),
      User.countDocuments({
        role: "ADMIN",
        isDeleted: false,
      }),
      User.countDocuments({
        role: "USER",
        isDeleted: false,
      }),
      Book.countDocuments({}),
      Book.countDocuments({
        isDeleted: false,
      }),
      Book.countDocuments({
        isDeleted: true,
      }),
      Review.countDocuments({}),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        users: {
          totalUsers,
          activeUsers,
          blockedUsers,
          deletedUsers,
          adminCount,
          normalUsers,
        },
        books: {
          totalBooks,
          activeBooks,
          deletedBooks,
        },
        reviews: {
          totalReviews,
        },
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};