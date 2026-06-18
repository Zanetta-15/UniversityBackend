const routes = require("./routes" );
const sequelize = require("./config/db");
const express = require("express");
const app = express();
app.use(express.json()); // IMPORTANT
app.use(express.urlencoded({ extended: true })); // optional for forms
app.use('/api',routes);

     async function dbConnection() {
  try {
    await sequelize.authenticate();
    console.log("Connection established");
    // NOTE: DB schema creation is managed outside the app (use your SQL files).
  } catch (error) {
    console.log("couldn't connect to db:", error.message);
  }
}


app.listen(3000, async()=>{
    console.log(`Server is runnning on port 3000`);
    await dbConnection();
   
}) 