import mongoose from "mongoose";

const UrlSchema=new mongoose.Schema({
    url:{
        type:String,
        required:true
       
    },
    shortenedUrl:{
        type:String,
        required:true
    }
},{timestamps:true})

export default mongoose.models.Url || mongoose.model("Url", UrlSchema);
