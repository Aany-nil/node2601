const express = require("express");
const AddstudentsRoutes = require("./AddStudentsRoutes");
const DeletestudentsRoutes = require("./DeleteRoutes");
const router = express.Router();


router.use("/dashboard", AddstudentsRoutes)
router.use("/dashboard", DeletestudentsRoutes)


module.exports = router;