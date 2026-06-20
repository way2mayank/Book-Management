import User from "../models/User.js";
import Review from "../models/reviewModel.js";
import Book from "../models/bookModel.js";
import { uploadToCloudinary, deleteFromCloudinary } from "../utils/cloudinaryUpload.js";


const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const { name, mobile } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Name
    if (name) {
      user.name = name.trim();
    }

    // Mobile
    if (mobile) {
      const mobileExists = await User.findOne({
        mobile,
        _id: { $ne: userId },
      });

      if (mobileExists) {
        return res.status(409).json({
          success: false,
          message: "Mobile number already exists",
        });
      }

      user.mobile = mobile;
    }

    // Profile Image
    if (req.file) {
      await deleteFromCloudinary(user.profileImage?.publicId);

      const image = await uploadToCloudinary(
        req.file.path,
        "book-management/users",
      );

      user.profileImage = image;
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        role: user.role,
        profileImage: user.profileImage,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const deleteAccount = async (req, res) => {
  try {
    const currentUser = req.user;

    let userId;

    if (req.params.id && currentUser.role === "ADMIN") {
      userId = req.params.id;
    } 
    else {
      userId = currentUser.id;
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
        message: "User already deleted",
      });
    }

    user.isDeleted = true;
    user.deletedAt = new Date();

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Account deleted successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



const userDashboard = async (req, res) => {
  try {
    const userId = req.user.id;

    const [user, totalReviews, myBooksCreated] = await Promise.all([
      User.findById(userId).select(
        "-password -refreshToken"
      ),

      Review.countDocuments({
        user: userId,
      }),

      Book.countDocuments({
        createdBy: userId,
        isDeleted: false,
      }),
    ]);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isDeleted) {
      return res.status(400).json({
        success: false,
        message: "Account is deleted",
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        profile: {
          id: user._id,
          name: user.name,
          email: user.email,
          mobile: user.mobile,
          role: user.role,
          profileImage: user.profileImage,
        },

        statistics: {
          totalReviews,
          myBooksCreated,
        },

        status: {
          isBlocked: user.isBlocked,
          isDeleted: user.isDeleted,
          lastLogin: user.lastLogin,
          createdAt: user.createdAt,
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
export { updateProfile ,deleteAccount, userDashboard};