require("dotenv").config();
const express = require("express");
const app=express()
const path=require("path")
const dbConnection=require("./Config/DBconfig")
const cookieParser = require("cookie-parser");
const Auth = require("./Middleware/Auth");


dbConnection.dbConnect()



app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));


app.set("view engine","ejs")
app.set("views", path.join(__dirname, "Views"));

app.get("/",(req,res)=>{
    res.render("Login")
})

app.get("/signup",(req,res)=>{
    res.render("Signup")
})

app.get("/Dashboard",Auth,(req,res)=>{
    res.render("Dashboard")
})

app.get("/Generate",Auth,(req,res)=>{
    res.render("Generate")
})

app.get("/myqr",Auth,(req,res)=>{
    res.render("myQR")
})

app.use("/", require("./Routes/userApi"));


app.listen(4000,() => {
  console.log("Server is running on 4000");
});
