import { Router } from "express";
import bookRouter from "./bookRoutes";

const routes = Router();

routes.use("/book", bookRouter)

export default routes;