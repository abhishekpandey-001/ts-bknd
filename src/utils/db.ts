import mongoose from "mongoose";

export const connectDb: () => Promise<void> = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not defined");
    }
    await mongoose.connect(process.env.MONGO_URI as string);
    console.log("Connected to Database");
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.log("Connection to Database Failed", message);
    process.exit(1);
  }
};
