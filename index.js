require("dotenv").config();
const express = require("express");
const app = express();

const PORT = process.env.PORT;

app.get("/", (req, res) => {
    res.json({ "message": "Hello" });
})

app.get("/login", (req, res) => {
    res.json({ "message": "login" });
})

app.listen(PORT, () => {
    console.log('====================================');
    console.log(`app is running on port ${PORT}`);
    console.log('====================================');
})