const mongoose = require("mongoose")
const db_url = process.env.DB_URL

const dbConnected = function dbConnected() {
   mongoose.connect(db_url).then(() => {
    console.log("Database is connected");
}).catch((error) => {
    console.log(`Database is not connected, ${error}`);
})
  }


module.exports = dbConnected;
