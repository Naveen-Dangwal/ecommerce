const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB=require('./config/db');
const productRoutes=require('./routers/productroutes');
const userRoutes=require('./routers/userroutes');
const adminRoutes=require('./routers/adminroutes');

dotenv.config();
const app= express();

app.use(express.json());
app.use(cors({
    origin :[process.env.FRONTEND_URL],
    methods:['GET','POST','PUT','DELETE','PATCH'],
    credentials:true,
}));

app.get('/',(req,res)=>{
    res.send ('this is the backend');
});

app.use('/api/product',productRoutes);
app.use('/api/user',userRoutes);
app.use('/api/admin',adminRoutes);

const PORT = process.env.PORT;

connectDB().then(()=>{
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
  });
})

