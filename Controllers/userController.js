const user = require("../Model.js/userModel");
const jwt = require("jsonwebtoken");

const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRETE_KEY, {
    expiresIn: "7d",
  });
};

module.exports.signup = async (req, res, next) => {
  const { username, email, password, confirmPassword } = req.body;

  try {
    const existTrue = await user.findOne({ email: email });
    if (existTrue) {
     return res.json({ message: "This email is already exist", status: false });
    }
    if(password!=confirmPassword){
      return  res.json({message: "Password is not matching", status: false})
    }
      const newMember = new user({
        username: username,
        email: email,
        password: password,
      });
      const userDetails = await newMember.save();
      const token = createToken(newMember._id);
      res.json({
        message: "Signup successfully",
        status: true,
        token,
      });
    
  } catch (err) {
    console.log(err);
  }
};


module.exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const customer = await user.findOne({ email });
    if (customer) {
      console.log(customer, "customer found!!!!!");
      const auth = await bcrypt.compare(password, customer.password);
      console.log(auth, "auth data!!!!");
      if (auth) {
        console.log("insert into if condition!");
        const token = createToken(customer._id);
         res.cookie("jwtToken", token, {
          httpOnly: true,       
          maxAge:  7 * 24 * 60 * 60 * 1000,
          secure: false        
        });
        res.status(200).json({ user: customer, created: true, token });
      } else {
        console.log("auth completed!!!!!!");
        throw Error("Incorrect password");
      }
    } else {
      throw Error("Incorrect Email");
    }
  } catch (error) {
    const errors = handleErrors(error);
    res.json({ errors, created: false });
  }
};
