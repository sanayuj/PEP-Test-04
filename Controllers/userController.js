const user = require("../Model.js/userModel");
const jwt = require("jsonwebtoken");
const bcrypt=require("bcrypt")
const QRCodeG = require("qrcode");
const QRModel=require("../Model.js/QRModel")

const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRETE_KEY, {
    expiresIn: "7d",
  });
};

module.exports.signup = async (req, res, next) => {
  const { name, email, password } = req.body;

  try {
    const existTrue = await user.findOne({ email: email });
    if (existTrue) {
     return res.json({ message: "This email is already exist", status: false });
    }
      const newMember = new user({
        username: name,
        email: email,
        password: password,
      });
      const userDetails = await newMember.save();

       res.redirect("/");
    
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
        res.redirect("/Dashboard")
        res.status(200).json({ user: customer, created: true, token });
      } else {
        console.log("auth completed!!!!!!");
        throw Error("Incorrect password");
      }
    } else {
      throw Error("Incorrect Email");
    }
  } catch (error) {
    console.log(error);
    
    res.json({ message:"Issue!", created: false });
  }
};


module.exports.generate = async (req, res, next) => {
     const { data } = req.body;
    console.log(data,"DDAAAATTTAAAA!!!!");
     
try {
     const qrImage = await QRCodeG.toDataURL(data);
      const newQR = new QRModel({
      userId: req.user._id,   
      text: data,
      qrImage: qrImage
    });

    await newQR.save();

    res.render("showQR", {
      qr: qrImage,
      text: data
    });
} catch (error) {
 console.log(error);
    
}

}



module.exports.viewQRDetails = async (req, res) => {
  try {

    const qrList = await QRModel.find({ userId: req.user._id });

    res.render("myQR", { qrList });

  } catch (error) {
    console.log(error);
  }
};