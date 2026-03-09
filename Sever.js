
const express = require("express");
const app=express()
const path=require("path")
const dbConnection=require("./Config/DBconfig")
const cookieParser = require("cookie-parser");




dbConnection.dbConnect()


app.set("view engine","ejs")
app.set("views", path.join(__dirname, "Views"));

app.get("/",(req,res)=>{
    res.render("Login")
})

app.get("/signup",(req,res)=>{
    res.render("Signup")
})

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));



app.listen(4000,() => {
  console.log("Server is running on 4000");
});
