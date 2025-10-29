import { Schema, model } from 'mongoose'

const postSchema = new Schema({
    media: { type: String, required: true },
    description: {type: String, required: true},
    userid: {type: String, ref: 'User', required: true}
})



export default model("Post", postSchema)