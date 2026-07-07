import { NextFunction, Request, Response } from "express";
import { querySchema } from "../shared/schema.js";

export class ListBookController {
    constructor(public service: any){}
    async execute(req: Request, res: Response, next: NextFunction) {
        try{
            const {category, search, limit, page, id} = querySchema.parse(req.query)

            const searchValid = search?.toLowerCase()
            const categoryValid = category?.toLowerCase()
            const limitNum = Number(limit)
            const pageNum = Number(page)

            const response = await this.service.execute(categoryValid, searchValid, limitNum, pageNum, id)

            return res.status(200).json({books: response})
        } catch(err){
            console.error(err)
            return next()
        }
    }
}