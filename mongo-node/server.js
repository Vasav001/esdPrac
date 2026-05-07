const express = require('express')
const mongoose = require('mongoose')

const hiRoutes = require("./routes") 

const app = express()

app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/esd")
    .then(
        () => console.log("MongoDB connected")
    )
    .catch(
        (err) => console.log("error: ", err)
    )

const UserSchema = new mongoose.Schema({
    name: String,
    password: String
})

const User = mongoose.model("User", UserSchema)

app.use("/hi", hiRoutes)

app.get("/users", async (req, res) => {
    const users = await User.find();
    res.json(users);
})

app.post("/user", async (req, res) => {
    const newUser = req.body;
    const user = await User.create(newUser);
    res.json(user);
})

app.put("/user/:name", async (req, res) => {
    const name = req.params.name;
    const existingUser = await User.findOne({name})
    if(!existingUser) return res.status(400).json("Bad request")
    const updatedUser = await User.findByIdAndUpdate(existingUser._id, req.body, {new: true})
    res.json(updatedUser)
})

app.delete("/user/:name", async (req, res) => {
    const user = await User.deleteOne({name: req.params.name})
    res.json(user)
})

app.listen(3000, () => {
    console.log("App started at port 3000");
})