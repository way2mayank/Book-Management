const roleMiddleware = (...roles) => {
  return (req, res, next) => {
    const userRole = req.user.role?.toUpperCase();

    const allowedRoles = roles.map(r => r.toUpperCase());

    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    next();
  };
};

export default roleMiddleware;