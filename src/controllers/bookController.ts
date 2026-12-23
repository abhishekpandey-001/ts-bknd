import { Request, Response } from "express";
import { Book } from "../models/book";
import { ROLES } from "../utils/roles";

// Getting books
export const getBooks = async (req: Request, res: Response) => {
  try {
    const bookListing = await Book.find();

    if (bookListing.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "No books found" });
    }

    return res
      .status(200)
      .json({ success: true, message: "Books found", data: bookListing });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error", errorMessage });
  }
};

// Adding a book
export const addBook = async (req: Request, res: Response) => {
  if (req.role !== ROLES.creator && req.role !== ROLES.admin) {
    return res.status(403).json({
      success: false,
      message: "Access is only limited to creators and admins",
    });
  }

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

// Updating a book
export const updateBook = async (req: Request, res: Response) => {
  if (req.role !== ROLES.admin) {
    return res.status(403).json({
      success: false,
      message: "You don't have the permission to update a book",
    });
  }

  const { id } = req.params;
  const { name, publishYear, description, author } = req.body;

  try {
    const book = await Book.findByIdAndUpdate(
      id,
      {
        name,
        publishYear,
        description,
        author,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!book) {
      return res
        .status(404)
        .json({ success: false, message: "Book Not Found" });
    }

    return res.status(200).json({
      success: true,
      message: "Book Updated",
      data: book,
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : String(error);

    if (
      error instanceof Error &&
      (error.name === "ValidationError" || error.name === "CastError")
    ) {
      return res.status(400).json({ success: false, message: errorMessage });
    }

    return res.status(500).json({ success: false, message: errorMessage });
  }
};

// Deleting a book
export const deleteBook = async (req: Request, res: Response) => {
  if (req.role !== ROLES.admin) {
    return res.status(403).json({
      success: false,
      message: "You don't have the permission to delete a book",
    });
  }
  const { id } = req.params;

  try {
    const book = await Book.findByIdAndDelete(id);

    if (!book) {
      return res
        .status(404)
        .json({ success: false, message: "Book Not Found" });
    }

    return res
      .status(200)
      .json({ success: true, message: "Book Deleted Successfully" });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : String(error);

    if (error instanceof Error && error.name === "CastError") {
      return res.status(400).json({ success: false, message: errorMessage });
    }

    return res.status(500).json({ success: false, message: errorMessage });
  }
};
