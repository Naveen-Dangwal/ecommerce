const jwt=require('jsonwebtoken');
const Admin=require('../models/admin');
const User=require('../models/user');


const authMiddleware=async(req,res,next)=>{
    try {
        // first get the token 
        let token;

        if(
            req.headers.authorization && 
            req.headers.authorization.startWith('Bearer')
        ){
            token=req.headers.authorization.split(' ')[1];
        }

        if(!token){
            return res.status(401).json({
                success:false,
                message:'Not authorized to access this route'
            });
        }

        try {
            // verify the token 
            const decoded=jwt.verify(token,process.env.JWT_SECRET);
            //check if the token has userType
            if(!decoded.userType){
                return res.status(401).json({
                    success:false,
                    message:'Invalid token format',
                })
            }

            // find the user based on the userType
            let user;
           
            if(decoded.userType='admin'){
                user=await Admin.findOne(decoded.id).select('-password');
            }

            else if(!user){
                return res.status(401).json({
                    success:false,
                    message:
                    'User not found'
                });
            }

            // add user info to request 
            req.user={
                id:user._id,
                userType:decoded.userType,
                email:user.email
            };

            next();

        } catch (error) {
            console.error('Token verification error',error);
            return res.status(401).json({
                success:false,
                message:'Not authorised to access this route',
            });
        }
    } catch (error) {
        console.log('Auth middleware error',error);
        return res.status(500).json({
            success:false,
            message:'Internal server error'
        });
        
    }
};

module.exports={authMiddleware}