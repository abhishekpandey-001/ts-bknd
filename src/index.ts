import "dotenv/config";
import express, { Express, Request, Response } from "express";
import cors from "cors";
import { connectDb } from "./utils/db";

const app: Express = express();

// Middlewares
app.use(
  cors({
    origin: process.env.HOST_url || "*",
  }),
);
app.use(express.json());

// Health Check
app.get("/", (req: Request, res: Response) => {
  res.json({ success: true, message: "Server is running" });
});

const PORT = process.env.PORT || 5000;

const startServer = async (): Promise<void> => {
  try {
    await connectDb();
    app.listen(PORT, () => {
      console.log(`Server started on PORT ${PORT}`);
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Failed to start server:", message);
    process.exit(1);
  }
};

startServer();
