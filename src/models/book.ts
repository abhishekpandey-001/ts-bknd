import mongoose, { Schema } from "mongoose";

interface IBook {
  name: string;
  author: string;
  publishYear: number;
  description: string;
}

const bookSchema = new Schema<IBook>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    author: {
      type: String,
      required: true,
      trim: true,
    },
    publishYear: {
      type: Number,
      required: true,
      min: 1000,
      max: new Date().getFullYear() + 1,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

const Book = mongoose.models.Book || mongoose.model<IBook>("Book", bookSchema);

export { Book, IBook };