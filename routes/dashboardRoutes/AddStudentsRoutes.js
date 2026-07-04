const express = require("express");
const router = express.Router();


const AddstudentsRoutes = router.get("/add", (req, res) => {
    res.send("akhane student add hobe")
})

module.exports = AddstudentsRoutes;