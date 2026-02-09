const express=require('express');
const Product=require('../models/product');

// create product 

const createProduct=async(req,res)=>{
    try {
        const {name,price,imageUrl,category}=req.body;

        if(!name || !price || !imageUrl || !category){
            return res.status(404).json({message:'Please fill all the fields'});
        }

        const product=await Product.create({
            name,
            price,
            imageUrl,
            category,
        });

        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({message:'Server error'});
    }
};

const getProducts=async(req,res)=>{
    try {
        const products=await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({message:'Server error'});
    }
};

const getProductById=async(req,res)=>{
    try{
        const product=await Product.findById(req.params.id);
        if(!product){
            return res.status(404).json({message:'Product not found'});
        };
        res.status(200).json(product);
    }
    catch(error){
        res.status(500).json({message:'Server error'});
    }
};

const updateProduct=async(req,res)=>{
    try {
        const {name,price,imageUrl,category}=req.body;
        const product=await Product.findById(req.params.id);

        if(!product){
            return res.status(404).json({message:'Product not found'});
        }

        product.name=name || product.name;
        product.price=price || product.price;
        product.imageUrl=imageUrl || product.imageUrl;
        product.category=category || product.category;

        const updatedProduct=await product.save();
        res.status(200).json(updatedProduct);

    } catch (error) {
        res.status(500).json({message:'Server error'});
    }
};

const deleteProduct=async(req,res)=>{{
    try {
        const product=await Product.findById(req.params.id);

        if(!product){
            return res.status(404).json({message:'Product not found'});
        }

        await product.remove();
        res.status(200).json({message:'Product removed'});
    } catch (error) {
        res.status(500).json({message:'Server error'});
    }
}};

module.exports={createProduct,getProducts,getProductById,updateProduct,deleteProduct};