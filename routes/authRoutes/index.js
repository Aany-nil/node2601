const express = require("express");
const RegistrationRoutes = require("./RegistrationRoutes");
const LoginRoutes = require("./LoginRoutes");
const router = express.Router();


router.use("/auth", RegistrationRoutes)
router.use("/auth", LoginRoutes)


module.exports = router;