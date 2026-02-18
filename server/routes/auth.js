import express from "express";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import middleware from '../middleware/middleware.js';


const router = express.Router();

router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const user = await User.findOne({ email });

        if (user) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
        });

        await newUser.save();
        console.log(req.body);

        return res.status(201).json({
            success: true,
            message: "Account created successfully"
        });

    } catch (error) {
        console.log("REGISTER ERROR:", error);
        return res.status(500).json({
            success: false,
            message: "Error in Adding User"
        });
    }
});

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: "User Not exists" });
        }

        const checkPassword = await bcrypt.compare(password, user.password);

        if (!checkPassword) {
            return res.status(400).json({
                success: false,
                message: "Invalid Credentials"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            "secretkeyofnoteapp123@",
            { expiresIn: "1h" }
        );

        return res.status(200).json({
            success: true,
            token,
            user: { name: user.name },
            message: "Login successfully"
        });

    } catch (error) {
        console.log("LOGIN ERROR:", error);
        return res.status(500).json({
            success: false,
            message: "Error in Login Server"
        });
    }
});

router.get('/verify', middleware, async (req, res) =>{
    console.log("verify")
    return res.status(200). json({success: true, user: req.user})

})


export default router;
