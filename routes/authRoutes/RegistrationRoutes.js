const express = require("express");
const RegistrationControllers = require("../../controllers/authControllers/RegistrationControllers");
const router = express.Router();


const RegistrationRoutes = router.post("/registration", RegistrationControllers)

module.exports = RegistrationRoutes;