const express=require('express');
const router=express.Router();
const { authMiddleware }=require('../middlewares/authmiddleware');
const { registerAdmin, loginAdmin }=require('../controller/admincontroller');

router.post('/register',registerAdmin);
router.post('/login',loginAdmin);

module.exports=router;