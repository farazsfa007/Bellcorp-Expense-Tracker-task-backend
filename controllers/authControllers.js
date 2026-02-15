const User = require("../models/User");
const bcrypt = require('bcryptjs');
const tokenGenerator = require("../utils/tokenGenerator");

const registerUser = async (req,res) =>{
    try {
        const {username,email,password} = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({message: "Please add all fields"})
        }

        const userExists = await User.findOne({email});
        if (userExists){
            return res.status(400).json({message:"User already exists"})
        }

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt);

        const user = await User.create({
            username,
            email,
            password: hashedPassword,
        });

        if (user){
            res.status(201).json({

                _id: user._id,
                username:user.username,
                email:user.email,
                token:tokenGenerator(user._id)
            })
        }else{
            res.status(400).json({message:"Invalid user Data"})
        }
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}
const loginUser = async (req,res) =>{
    try {
        const {email,password} = req.body;

        const user = await User.findOne({email});

        if(user && (await bcrypt.compare(password,user.password))){
            res.json({
                _id: user._id,
                username: user.username,
                email:user.email,
                token:tokenGenerator(user._id)
            })
        } else {
            res.status(400).json({message:'invalid credential'})
        }
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

module.exports = { registerUser, loginUser}