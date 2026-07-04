const express = require("express");
const authRoutes = require("./authRoutes/index");
const router = express.Router();
const baseUrl = process.env.BS_URL
const dashboardRoutes = require("./dashboardRoutes")


router.use(baseUrl, authRoutes)
router.use(baseUrl, dashboardRoutes)


module.exports = router;