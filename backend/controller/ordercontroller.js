const express=require('express');
const Order = require('../models/order');

const createOrder=async(req,res)=>{
    try {
        const {userId,productId,price}=req.body;
        if(!userId || !productId || !price){
            return res.status(404).json({message:'Please fill all the fields'});
        }

        const order=await Order.create({
            userId,
            productId,
            price,
        });
        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({message:'Server error'});
    }
};

const getOrders=async(req,res)=>{
    try {
        const orders=await Order.find().populate('userId').populate('productId');
        if(!orders){
            return res.status(404).json({message:'No orders found'});
        }
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({message:'Server error'});
    }
};

const getOrderByIdStatus=async(req,res)=>{
    try {
        const order=await Order.findById(req.params.id).populate('userId').populate('productId');
        if(!order){
            return res.status(404).json({message:'Order not found'});
        }
        res.status(200).json(order);
    } catch (error) {
        
    }
};

