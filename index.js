const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);


require('dotenv').config();
const app = express();
app.listen(process.env.PORT || 3000, () => {
    console.log(`Server is running on port ${process.env.PORT || 3000}`);
});

app.use(cors({
    origin: 'https://shoppingzone-frontend-new-k8l2.vercel.app',
    methods: ['GET','POST','PUT','DELETE'],
    credentials: true
}));
app.use(express.json());

app.get('/', (req, res) => {
    res.send("Backend is Running Successfully")
})
require('dotenv').config()
mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((err) => {
        console.error('Error connecting to MongoDB:', err);
    });

const productSchema =new mongoose.Schema({
    Name: String,
    Category: String,
    Price: Number ,
    DiscountedPrice: Number,
    Offerpercentage:String,
    Ratings:Number,
    UserRatings: Number,
    ImageURL: String,
    Description: String,
    Stock: Number
});

const product =mongoose.model("product",productSchema)

app.post('/add',async(req,res)=>{
    const item=await product.create(req.body)
    console.log(req.body);
    res.json(item) 
})

app.get('/showproduct',async(req,res)=>{
    const data = await product.find()
    res.send(data)
})

