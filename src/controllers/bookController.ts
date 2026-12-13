import { Request, Response } from "express";
import { Book } from "../models/book";

// Getting books
export const getBooks = (req: Request, res: Response) => {
  return res.json({ success: true, message: "Books found" });
};

// Adding a book
export const addBook = async (req: Request, res: Response) => {
  const { name, author, description, publishYear } = req.body;

  try {
    const book = await Book.create({
      author,
      name,
      description,
      publishYear,
    });

    return res
      .status(201)
      .json({ success: true, message: "Book Created!", data: book });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : String(error);

    if (error instanceof Error && error.name === "ValidationError") {
      return res.status(400).json({ success: false, message: errorMessage });
    }

    return res.status(500).json({ success: false, message: errorMessage });
  }
};
