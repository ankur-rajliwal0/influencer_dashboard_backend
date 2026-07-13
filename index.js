import express from "express"
import cors from "cors"
import uploadroutes from "./routes/uploadroutes.js"
import { configDotenv } from "dotenv";
const app = express();


app.use(cors({
    origin:"*"
}));
app.use(express.json());

app.use("/api",uploadroutes)

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});