import "dotenv/config";
import express, { Express } from "express";

const app: Express = express();
const port = process.env.PORT || 5000;


app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});