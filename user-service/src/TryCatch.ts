import { NextFunction, RequestHandler } from "express";
import { Request, Response } from "express";
const TryCatch=(handler:RequestHandler):RequestHandler=>{
    return async(req:Request,res:Response ,next:NextFunction)=>{
        try{
            await handler(req,res,next);
        }catch(error:any){
            res.status(500).json({
                message:error.message
            })
        }
    }
}
export default TryCatch;
// app.get("/data", async (req, res, next) => {
//     try {
//       const result = await fetchData();
//       res.json(result);
//     } catch (err) {
//       res.status(500).json({ message: err.message });
//     }
//   });
// app.get("/data", TryCatch(async (req, res) => {
//     const result = await fetchData();
//     res.json(result);
//   }));
  