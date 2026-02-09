const express=require('express');
const router=express.Router();
const { authMiddleware }=require('../middlewares/authmiddleware');
const { createProduct, getProducts, getProductById, updateProduct, deleteProduct } = require('../controller/productcontroller');

router.post('/create-product',authMiddleware,createProduct);
router.get('/get-products',getProducts);
router.get('/get-product/:id',getProductById);
router.put('/update-product/:id',authMiddleware,updateProduct);
router.delete('/delete-product/:id',authMiddleware,deleteProduct);

module.exports=router;
