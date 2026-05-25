import mongoose, { Schema } from "mongoose";

mongoose.connect("mongodb://localhost:27017");

const userSchema = new Schema({
    firstName: String,
    username: String,
    email: String,
    password: String
});

const User = mongoose.model("User", userSchema);

export default User;