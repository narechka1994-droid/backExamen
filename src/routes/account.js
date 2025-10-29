import express from 'express'
import { isAuthenticated } from '../middlewares/isAuthenticated.js'
import accountController from '../controllers/accountController.js'
import { upload } from "../services/upload.js"
export const accountRouter = express.Router()



accountRouter.use(isAuthenticated)
accountRouter.get('/search/:text', accountController.searchUsers)
accountRouter.get("/:id", accountController.getUser )
accountRouter.post("posts", upload.single("media"), accountController.setPost)
accountRouter.post("/post/:id/comment", accountController.setComment)
accountRouter.delete("/post/:id", accountController.deleteComment)
accountRouter.get("/post/:id", accountController.getPostCom)
