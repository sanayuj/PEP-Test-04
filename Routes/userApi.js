const express = require("express");
const { signup, login, generate } = require("../Controllers/userController");
const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);

router.post("/generate",generate)







router.get("/logout", (req,res) => {
  res.cookie("jwtToken", "", { maxAge: 1 });
  res.redirect("/");
});



module.exports = router;
