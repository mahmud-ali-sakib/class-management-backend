import express from "express";
import cors from "cors";
import subjectsRouter from "./routes/subjects.js";

const app = express();
const port = 8000;

if(!process.env.FRONTEND_URL) throw new Error('FRONTEND_URL is not set')

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true, // allow cookies
  })
);

app.use(express.json());

app.use("/api/subjects", subjectsRouter);

app.get("/", (_req, res) => {
  res.send("Hello from Express!");
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
