const User = require('../models/User.js')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken');

const signup = async(req, res)=>{
    try{
        const {name, email, password} = req.body;
        const exsistUser = await User.findOne({email});

        if(exsistUser){
            return res.status(400).json({ message: "user already exist"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        const token = jwt.sign(
            {id: user._id, email: user.email},
            process.env.JWT_SECRET,
            {expiresIn: '7d'}
        );

        
        res.status(201).json({
            message: 'User created successfully',
            token,
            user:{
                id: user._id,
                name: user.name,
                email: user.email
            }
        })
    }catch(error){
        res.status(500).json({message: error.message});
    }
}

const login = async(req, res)=>{
    try{
        const {email, password} = req.body;
        const exsistUser = await User.findOne({email});

        if(!exsistUser){
           return res.status(400).json({message:"User not found"})
        }
        const isMatch = await bcrypt.compare(password, exsistUser.password)
            if(!isMatch){
                return res.status(400).json({message:"Invalid password"});
            }
            const token = jwt.sign(
                {id: exsistUser._id, email: exsistUser.email},
                process.env.JWT_SECRET,
                {expiresIn: '7d'}
            )
    
        res.status(200).json({
            message: 'Login successfully',
            token,
            user:{
                id: exsistUser._id,
                name: exsistUser.name,
                email: exsistUser.email
            }
        })
    }catch(error){
        console.log("Login error:", error);
        res.status(500).json({message:"Error in logging in", error})
    }
}

module.exports = {signup, login}