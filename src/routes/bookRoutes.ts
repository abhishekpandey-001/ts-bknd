import {Request, Response, Router} from "express";

const bookRouter = Router();

bookRouter.get("/get-books", (req:Request, res:Response)=>{
    res.send({success: true, message: "No books found"})
})


export default bookRouter;