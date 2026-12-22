import { NextFunction, Request, Response } from "express";
import jwt, { Secret } from "jsonwebtoken";

export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.cookies?.token as string | undefined;

    if (!token) {
      return res.status(401).json({ success: false, message: "Access denied" });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return res
        .status(500)
        .json({ success: false, message: "JWT secret is not configured" });
    }

    const data = jwt.verify(token, secret as Secret) as { id: string; role: string };

    req.id = data.id;
    req.role = data.role;
    return next();
  } catch (error: unknown) {
    if (error instanceof jwt.JsonWebTokenError) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid or expired token" });
    }

    const errorMessage = error instanceof Error ? error.message : String(error);
    return res.status(500).json({ success: false, message: errorMessage });
  }
};