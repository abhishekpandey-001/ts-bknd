import "dotenv/config";
import express, { Express, Request, Response } from "express";
import cors from "cors";
import { connectDb } from "./utils/db";
import routes from "./routes";
import morgan from "morgan";
import cookieParser from "cookie-parser";

const app: Express = express();
app.use(morgan("dev"));

// Middlewares
app.use(
  cors({
    origin: process.env.HOST_URL,
    credentials: true
  }),
);
app.use(express.json());
app.use(cookieParser());

// Health Check
app.get("/", (req: Request, res: Response) => {
  res.json({ success: true, message: "Server is running" });
});

app.use("/api", routes);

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
