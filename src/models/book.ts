import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Book name is required"],
      trim: true,
    },
    author: {
      type: String,
      required: [true, "Author name is required"],
      trim: true,
    },
    publishYear: {
      type: Number,
      required: [true, "Publish year is required"],
      min: [1000, "Publish year looks too early"],
      max: [
        new Date().getFullYear() + 1,
        "Publish year cannot be in the future",
      ],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
  },
  { timestamps: true },
);

const Book = mongoose.models.Book || mongoose.model("Book", bookSchema);

export default Book;
