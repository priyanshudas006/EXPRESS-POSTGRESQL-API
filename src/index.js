import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import dbConnection, { pool } from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import errorHandling from "./middlewares/errorHandler.js";
import createUserTable from "./data/createUserTable.js";
const app = express();
dotenv.config();
const port = process.env.PORT || 3001;
dbConnection();
//Middlewares
app.use(express.json());
app.use(cors());

//default server testing
app.get("/", async (req, res) => {
  const result = await pool.query("SELECT current_database()");
  console.log("end");
  res.send(`The database name is: ${result.rows[0].current_database}`);
});
//Routes
app.use("/api", userRoutes);
//Error handling middleware
app.use(errorHandling);
//Create table before starting server
createUserTable();
//Server
app.listen(port, () => {
  console.log(`app is listening at http://localhost:${port}`);
});
