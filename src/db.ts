import mongoose, { Schema } from "mongoose";

async function connectDb(){
    try{
        await mongoose.connect("mongodb://localhost:27017/brainly");
        console.log("MongoDb Connected ")
    }catch(err){
        console.error("mongodb Connection failed")

    }
}
 connectDb();
// USER SCHEMA
const userSchema = new Schema({
    name: String ,
    username: {type :String, unique:true},
    email: {type :String, unique:true},
    password: String
});

export const User = mongoose.model("User", userSchema);



// CONTENT SCHEMA
const contentSchema = new Schema({
    title : String,
    link: String,
    description: String,
    type: String,
    userId: {type: mongoose.Types.ObjectId,ref: "User",required : true},
    tags: [{type: mongoose.Types.ObjectId,ref: 'tag'}]

});

export const Content = mongoose.model("Content", contentSchema);



// LINK SCHEMA
const linkSchema = new Schema({
    hash: String,
    userId: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        unique: true
    }
});

export const Link = mongoose.model("Link", linkSchema);