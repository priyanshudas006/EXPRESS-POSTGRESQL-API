import { Pool } from "pg";
import dotenv from "dotenv"
dotenv.config();

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

const dbConnection = async () => {
    try {
        console.log("debunging");
        await pool.query("SELECT 1"); // test connection
        console.log(" Database connected successfully");
    } catch (error) {
        console.error(" Database connection failed:", error.message);
    }
};

export { pool };
export default dbConnection;