import { Request, Response } from "express";
import { User } from "../models/user";
import bcrypt from "bcrypt";
import jwt, { Secret } from "jsonwebtoken";

export const signUp = async (req: Request, res: Response) => {
  const { name, email, phone, username, password, role } = req.body;

  try {
    if (!name || !email || !phone || !username || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Please fill all the fields" });
    }

    if (typeof password !== "string") {
      return res
        .status(400)
        .json({ success: false, message: "The password must be a string" });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const normalizedUsername = String(username).trim().toLowerCase();

    const existingUser = await User.findOne({
      $or: [{ email: normalizedEmail }, { username: normalizedUsername }],
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists, please login",
      });
    }

    //Password hashing and security
    const securedPassword = await bcrypt.hash(password, 10);

    const safeRole = role === "creator" ? "creator" : "visitor";

    const createdUser = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      phone: String(phone).trim(),
      username: normalizedUsername,
      password: securedPassword,
      role: safeRole,
    });

    return res.status(201).json({
      success: true,
      message: "User Created",
      data: {
        id: createdUser._id,
        name: createdUser.name,
        email: createdUser.email,
        phone: createdUser.phone,
        username: createdUser.username,
        role: createdUser.role,
      },
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : String(error);

    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code?: number }).code === 11000
    ) {
      return res
        .status(409)
        .json({ success: false, message: "Email or username already in use" });
    }

    if (
      error instanceof Error &&
      (error.name === "ValidationError" || error.name === "CastError")
    ) {
      return res.status(400).json({ success: false, message: errorMessage });
    }

    return res.status(500).json({ success: false, message: errorMessage });
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, username, password } = req.body;

  try {
    if ((!email && !username) || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Please try with email or username" });
    }

    if (typeof password !== "string") {
      return res
        .status(400)
        .json({ success: false, message: "Password must be a string" });
    }

    const conditions: Record<string, string>[] = [];

    if (email) {
      conditions.push({ email: String(email).trim().toLowerCase() });
    }

    if (username) {
      conditions.push({ username: String(username).trim().toLowerCase() });
    }

    const user = await User.findOne({ $or: conditions }).select("+password");

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid Credentials" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid Credentials" });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return res
        .status(500)
        .json({ success: false, message: "JWT secret is not configured" });
    }

    const payload = {
      id: user._id.toString(),
      role: user.role,
    };

    const token = jwt.sign(payload, secret as Secret, {
      expiresIn: "1h",
    });

    return res
      .status(200)
      .cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 1000,
      })
      .json({
        success: true,
        message: "Logged in Successfully!",
        data: {
          id: user._id,
          name: user.name,
          email: user.email,
          username: user.username,
          role: user.role,
        },
      });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    return res.status(500).json({ success: false, message: errorMessage });
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    return res
      .status(200)
      .clearCookie("token", {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      })
      .json({
        success: true,
        message: "Logged out successfully!",
      });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    return res.status(500).json({ success: false, message: errorMessage });
  }
};
