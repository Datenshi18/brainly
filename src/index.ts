import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { z } from "zod";
import { User, Content, Link } from "./db.js";
import authMiddleware from "./middleware.js";

import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET;




// SIGNUP
app.post("/api/v1/signup", async (req, res) => {

    const signupSchema = z.object({
        username: z.string().min(3),
        name: z.string().min(3),
        email: z.string().email(),
        password: z.string().min(6).max(20)
    });


    const signupData = signupSchema.safeParse(req.body);

    if (!signupData.success) {
        return res.status(411).json({
            msg: "Invalid Inputs",
            errors: signupData.error.issues
        });
    }

    const { username, name, email, password } = signupData.data;

    try {

        const existingUser = await User.findOne({
            email: email
        });

        if (existingUser) {
            return res.status(403).json({
                msg: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            username,
            name,
            email,
            password: hashedPassword
        });

        const token = jwt.sign(
            {
                id: user._id
            },
            JWT_SECRET!
        );

        return res.status(200).json({
            msg: "User created successfully",
            token
        });

    } catch (error) {
        console.error(error)

        return res.status(500).json({
            msg: "Server Error"
        });

    }
});

// SIGNIN
app.post("/api/v1/signin", async (req, res) => {

    const signinSchema = z.object({
        email: z.string().email(),
        password: z.string().min(6)
    });

    const signinData = signinSchema.safeParse(req.body);

    if (!signinData.success) {
        return res.status(411).json({
            msg: "Invalid Inputs"
        });
    }

    const { email, password } = signinData.data;

    try {

        const user = await User.findOne({
            email: email
        });

        if (!user) {
            return res.status(403).json({
                msg: "User not found"
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password!
        );

        if (!passwordMatch) {
            return res.status(403).json({
                msg: "Incorrect password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id
            },
            JWT_SECRET!
        );

        return res.status(200).json({
            msg: "Signin successful",
            token
        });

    } catch (error) {

        return res.status(500).json({
            msg: "Server Error"
        });

    }
});

// CREATE CONTENT
app.post("/api/v1/content", authMiddleware, async (req: any, res) => {
    try {
        const title = req.body.title
        const link = req.body.link
        const type = req.body.type
        const description = req.body.description

        await Content.create({
            title,
            link,
            type,
            description,
            userId: req.userId,
            tags:[]
        })

        return res.json({
            msg: "Content added successfully"
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({
            msg: "Error occured"
        })
    }
});



// GET CONTENT
app.get("/api/v1/content", authMiddleware, async (req: any, res) => {

    try {

        const content = await Content.find({
            userId: req.userId
        }).populate("userId" , "username")

        return res.status(200).json({
            content
        });

    } catch (error) {

        return res.status(500).json({
            msg: "Server Error"
        });

    }
});



// DELETE CONTENT
app.delete("/api/v1/content", authMiddleware, async (req: any, res) => {

    const contentId = req.body.contentId;

    try {

        await Content.deleteOne({
            _id: contentId,
            userId: req.userId
        });

        return res.status(200).json({
            msg: "Content deleted successfully"
        });

    } catch (error) {

        return res.status(500).json({
            msg: "Server Error"
        });

    }
});



// GENERATE SHARE LINK
app.post("/api/v1/brain/share", authMiddleware, async (req: any, res) => {

    try {

        const existingLink = await Link.findOne({
            userId: req.userId
        });

        if (existingLink) {

            return res.status(200).json({
                link: existingLink.hash
            });
        }

        const hash = crypto.randomBytes(5).toString("hex");

        await Link.create({
            hash,
            userId: req.userId
        });

        return res.status(200).json({
            link: hash
        });

    } catch (error) {

        return res.status(500).json({
            msg: "Server Error"
        });

    }
});



// ACCESS SHARED CONTENT
app.get("/api/v1/brain/:shareLink", async (req, res) => {

    const hash = req.params.shareLink;

    try {

        const link = await Link.findOne({
            hash
        });

        if (!link) {
            return res.status(404).json({
                msg: "Invalid share link"
            });
        }

        const content = await Content.find({
            userId: link.userId!
        });

        const user = await User.findById(link.userId);

        return res.status(200).json({
            username: user?.username,
            content
        });

    } catch (error) {

        return res.status(500).json({
            msg: "Server Error"
        });

    }
});



app.listen(3000, () => {
    console.log("Server running on port 3000");
});
