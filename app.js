import express from "express";
import 'dotenv/config.js';

import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(express.json())

app.use((req, res, next) => {
    console.log(req.path, req.method);
    next();
})

const PORT = 5000 

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});