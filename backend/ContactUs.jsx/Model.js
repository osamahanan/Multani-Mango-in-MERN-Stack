import mongoose from "mongoose";

const contactSchema = mongoose.Schema({
    name:String,
    email:String,
    message:String
});

export const contactModel = mongoose.model("contact",contactSchema)