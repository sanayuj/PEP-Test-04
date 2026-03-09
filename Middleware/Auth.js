const jwt = require("jsonwebtoken");

const userModel = require("../Middleware/Auth");

module.exports = async (req, res, next) => {
  console.log("Inside of middleware !@@!!!!!!!");
  try {
    const token = req.cookies.jwtToken;

    if (!token)
      return res.json({
        loginfail: true,
        status: false,
        message: "no auth token",
      });

    const decoded = jwt.verify(token, process.env.JWT_SECRETE_KEY);

    const user = await userModel.findOne({ _id: decoded.id });
    if (!user)
      return res.json({
        loginfail: true,
        status: false,
        message: "Unauthorized",
      });
    req.user = user;
    next();
  } catch (error) {
    return res.json({
      loginfail: true,
      status: false,
      message: "Unauthorized access",
    });
  }
};
