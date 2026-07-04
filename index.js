const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const dbConnected = require("./configuration/dbConnection");
const router = require("./routes");
const app = express()
const PORT = process.env.PORT

app.use(express.json())

app.use(router)
dbConnected()


app.listen(PORT, (req, res) => {
  console.log(`Server is running ${PORT}`)
})

