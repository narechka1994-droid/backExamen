import { User } from "../models/index.js"
import { Post, Comment } from "../models/index.js"
import { upload } from "../services/upload.js"


class AccountController {
    async searchUsers(req, res) {
        const { text } = req.params
        const users = await User.find({
            name: { $regex: new RegExp(`^${text}`, 'i') }
        }).select("-password")
        res.send({ users })
    }
    async getUser(req, res) {
        const user = await User.findById(req.params.id).select("-password")
        return res.send({ user })
    }




    async setPost(req, res){
        upload
        try{
            const {id } = req.user
            const { description} = req.body

            if (!req.file) {
                return res.status(400).send({ message: "No file uploaded" });
            }

            const mediaPath = req.file.filename;
            const post = await Post.create({ media: mediaPath, description, user: id })
            return res.status(201).send({ ok: true, id: post._id })
        }catch(err){
            return res.status(400).send({ message: err.message })
        }
        
    }

    async setComment(req, res){
        try{
            const {id} = req.params
        const {text} = req.body
        const {userid} = req.user

        const comment = await Comment.create({ text, userid })
        return res.status(201).send({ ok: true, id: Comment._id })

        }catch(err){
            return res.status(400).send({ message: err.message })
        }
        
    }

    async deleteComment(req, res){
        try{
            const {commentId} = req.params
            const comment = Comment.findById(commentId)
            if(!comment) return res.status(400).send({message: "This user does not have such a comment."})
            const {del} = Comment.deleteOne(commentId)
            if(!del.length) return res.status(400).send({message: "Error"})
            return res.status(200).send({ok: true})
        }catch(err){
            return res.status(400).send({message: err.message})
        }
    }

    async getPostCom(req, res){
        try{
            const {postId} = req.params
            const {userId} = req.user
            const post = Post.findById(postId)
            if(!post) return res.status(400).send({message: "such a post will not be found"})
            const comments = Comment.findById(userId)
            comments ? comments : {}
            return res.status(200).send({post, comments})
        }catch(err){
            res.status(400).send({message: err.message})
        }
    }

}

export default new AccountController()