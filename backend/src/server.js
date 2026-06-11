import ConnectDb from "./config/database.js";
import express from "express";
import cors from "cors";

const server = express();
server.use(express.json());
server.use(cors());

server.use("/" , productRoutes);


ConnectDb()

export default server



