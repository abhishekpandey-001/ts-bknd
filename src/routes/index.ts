import { Router } from "express";
import bookRouter from "./bookRoutes";
import authRouter from "./authRoutes";

const routes = Router();

routes.use("/book", bookRouter);
routes.use("/auth", authRouter);

export default routes;
