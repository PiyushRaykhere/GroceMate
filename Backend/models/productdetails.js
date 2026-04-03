import mongoose from "mongoose";

let ProductSchema = new mongoose.Schema({
    name:String,
    image:String,
    count:Number,
    description:String,
    category:String
})

let Productdetails =  mongoose.model('Productdetails', ProductSchema)
export default Productdetails;
