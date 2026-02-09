const User=require('../models/user');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');

const generateUserToken=(id)=>{
    return jwt.sign(
        {
            id,
            userType:'user',
        },
       process.env.JWT_SECRET,
       {
        expiresIn:'7d'
       }
    )
};


// register user 
const registerUser=async(req,res)=>{
    try {
        const { name,email,password}=req.body;

       
        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:'User already exists'});
        }

        // hash password before saving 
        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);

        const user=await User.create({name,email,password:hashedPassword});
        const token=generateUserToken(user._id);
        
        res.status(201).json({
            success:true,
            token,
            user:{
                _id:user._id,
                name:user.name,
                email:user.email,
                password:hashedPassword,
            }
        });
    } catch (error) {
        res.status(500).json({message:error.message});
    }
};


// login user
const loginUser=async(req,res)=>{
    try {
        const {email,password}=req.body;

        if(!email || !password){
            return res.status(400).json({message:'Email and password are required'});
        }

        
        const user=await User.findOne({email});
        if(!user){
            res.status(401).json({
                success:false,
                message:'Invalid credentials'
            });
        }

        // check if the password is matches with the hashed password
        const isPasswordValid=await bcrypt.compare(password,user.password);
        if(!isPasswordValid){
            res.status(401).json({
                success:false,
                message:'Invalid email or password'
            });
        }

        // generate token
        const token=generateUserToken(User._id);
        res.status(200).json({
            success:true,
            token,
            user:{
                _id:user._id,
                name:user.name,
                email:user.email
            }
        });
    } catch (error) {
        console.log('login error:',error);
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};

module.exports={registerUser,loginUser};