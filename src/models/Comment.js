import { Schema, model } from 'mongoose'

const commentSchema = new Schema({
    text: {type: String, default: ""},
    userid: {type: String, ref: "Post", required: true}
})


export default model("Comment", commentSchema)