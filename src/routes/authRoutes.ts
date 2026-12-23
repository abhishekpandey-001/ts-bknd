import { Router } from "express";
import { login, logout, signUp } from "../controllers/authController";

const authRouter = Router();
authRouter.post("/signup", signUp);
authRouter.post("/login", login);
authRouter.post("/logout", logout);

export default authRouter;
