const express = require("express");
const router = express.Router();


const DeletestudentsRoutes = router.get("/delete", (req, res) => {
    res.send("akhane student delete hobe");
})

module.exports = DeletestudentsRoutes;