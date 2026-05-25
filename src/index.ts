import express from "express";
import mongoose from "mongoose"
import jwt from "jsonwebtoken";
import { z } from "zod";
const app = express();

app.post("api/v1/signup",(req , res)=>{
    const signupzod = {
     name : z.string()
    }
    const [username,password , firstName , email]= req.body
   
});

app.post("api/v1/signin", (req,res)=>{

})

app.post("api/v1/content", (req,res)=>{

})



app.get("api/v1/content", (req,res)=>{

})


app.delete("api/v1/content", (req,res)=>{

})

app.post("api/v1/share", (req,res)=>{

})

app.get("api/v1/:shareLink", (req , res)=>{
    
})