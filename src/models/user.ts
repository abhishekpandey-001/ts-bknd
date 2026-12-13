import mongoose, { Schema } from "mongoose";

type UserRole = "creator" | "visitor" | "admin";

interface IUser {
  name: string;
  email: string;
  phone: string;
  username: string;
  password: string;
  booksAdded?: mongoose.Types.ObjectId[];
  role: UserRole;
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      trim: true,
      required: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      required: true,
      unique: true,
    },
    phone: {
      type: String,
      trim: true,
      required: true,
    },
    username: {
      type: String,
      trim: true,
      lowercase: true,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    role: {
      type: String,
      enum: ["creator", "visitor", "admin"],
      default: "visitor",
    },
    booksAdded: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book",
      },
    ],
  },
  { timestamps: true },
);

const User = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

export { User, IUser, UserRole };
