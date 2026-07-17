import express from "express";
import dotenv from "dotenv";
import userRoutes from "./route.js";
dotenv.config();
import mongoose from "mongoose";
const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            dbName: "spotify"
        });
        console.log("Connected to MongoDB");
    }
    catch (error) {
        console.log(error);
        process.exit(1);
    }
};
const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());
app.use("/api/v1", userRoutes);
app.get("/", (req, res) => {
    res.send("Server is working");
});
app.listen(5000, () => {
    console.log("User service is running on port 3000");
    connectDb();
});
