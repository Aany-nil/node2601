const express = require("express");
const router = express.Router();


const LoginRoutes = router.get("/login", (req, res) => {
    res.send("ata login routes")
})

module.exports = LoginRoutes;
