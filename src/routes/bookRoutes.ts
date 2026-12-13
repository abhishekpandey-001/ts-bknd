import { Request, Response, Router } from "express";
import {
  addBook,
  deleteBook,
  getBooks,
  updateBook,
} from "../controllers/bookController";

const bookRouter = Router();

bookRouter.get("/get-books", getBooks);
bookRouter.post("/add-book", addBook);
bookRouter.put("/update-book/:id", updateBook);
bookRouter.delete("delete-book/:id", deleteBook);

export default bookRouter;
