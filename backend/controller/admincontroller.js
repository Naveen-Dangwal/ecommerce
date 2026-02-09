const Admin=require('../models/admin');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');

const generateAdminToken=(id)=>{
    return jwt.sign(
        {
            id,
            userType:'admin',
        },
       process.env.JWT_SECRET,
       {
        expiresIn:'7d'
       }
    )
};


// register admin 
const registerAdmin=async(req,res)=>{
    try {
        const { name,email,password}=req.body;

       
        const existingAdmin=await Admin.findOne({email});
        if(existingAdmin){
            return res.status(400).json({message:'Admin already exists'});
        }

        // hash password before saving 
        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);

        const admin=await Admin.create({name,email,password:hashedPassword});
        const token=generateAdminToken(admin._id);
        
        res.status(201).json({
            success:true,
            token,
            user:{
                _id:admin._id,
                name:admin.name,
                email:admin.email,
                password:hashedPassword,
            }
        });
    } catch (error) {
        res.status(500).json({message:error.message});
    }
};


// login admin 
const loginAdmin=async(req,res)=>{
    try {
        const {email,password}=req.body;

        if(!email || !password){
            return res.status(400).json({message:'Email and password are required'});
        }

        
        const admin=await Admin.findOne({email});
        if(!admin){
            res.status(401).json({
                success:false,
                message:'Invalid credentials'
            });
        }

        // check if the password is matches with the hashed password
        const isPasswordValid=await bcrypt.compare(password,admin.password);
        if(!isPasswordValid){
            res.status(401).json({
                success:false,
                message:'Invalid email or password'
            });
        }

        // generate token
        const token=generateAdminToken(admin._id);
        res.status(200).json({
            success:true,
            token,
            admin:{
                _id:admin._id,
                name:admin.name,
                email:admin.email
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

module.exports={registerAdmin,loginAdmin};