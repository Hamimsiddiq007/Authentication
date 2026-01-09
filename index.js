require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const e = require("express");
const PORT = process.env.PORT || 3000;
const dbURL = process.env.DB_URL;
const User = require("./models/user.model");

mongoose.connect(dbURL)
.then(() => console.log("Database connected"))
.catch((err) =>{
    console.log(err);
    process.exit(1);
})

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res)=>{
    res.status(200).sendFile(__dirname + "/views/index.html");
})

app.post("/register", async (req, res) => {
    const {email, password} = req.body;
    try {
        const newUser = new User({email, password});
        await newUser.save();
        res.status(201).json(newUser)
    } catch (error) {
        res.status(500).json(error.message)
    }
})
app.post("/login", async (req, res) => {
    try {
        const {email, password} = req.body;
        const user = await User.findOne({email: email});
        if(user && user.password === password){
            res.status(200).json({status: "Valid user"})
        }else{
            res.status(401).json({status: "Invalid user"})
        }
    } catch (error) {
        res.status(500).json(error.message)
    }
})

app.use((req, res, next) => {
    res.status(404).json({ message: "Route not found" });
})
app.use((err, req, res, next) => {
    res.status(500).json({ message: "Something went wrong" });
})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
