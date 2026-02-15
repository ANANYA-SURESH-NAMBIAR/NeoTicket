export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role))
      return res.status(403).json({ msg: "Forbidden" });
    next();
  };
};

// const jwt = require("jsonwebtoken");
// const User = require("../models/User"); // make sure path is correct

// const protect = async (req, res, next) => {
//   try {
//     const token = req.headers.authorization?.split(" ")[1];
//     if (!token) return res.status(401).json({ msg: "Not authorized" });

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // decoded.id must exist
//     if (!decoded.id) return res.status(401).json({ msg: "Token invalid" });

//     const user = await User.findById(decoded.id);
//     if (!user) return res.status(401).json({ msg: "User not found" });

//     req.user = user; // <-- now req.user._id exists
//     next();
//   } catch (err) {
//     console.error(err);
//     res.status(401).json({ msg: "Token invalid" });
//   }
// };

// module.exports = { protect };
