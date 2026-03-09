const jwt = require("jsonwebtoken");

const userModel = require("../Model.js/userModel")

module.exports = async (req, res, next) => {
  console.log("Inside of middleware !@@!!!!!!!");
  try {
    const token = req.cookies.jwtToken;
    console.log(token,"TTTOOO");
    
    if (!token){
         return res.redirect("/");
    }

    const decoded = jwt.verify(token, "hi");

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
