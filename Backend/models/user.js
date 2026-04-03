import mongoose from "mongoose";

let UserSchema = new mongoose.Schema({
    user:{
        type:String,
        required:true
    }, 
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    profilepicture:{
        type:String,
        default:''
    },
    age:{
        type:String,
        required:true
    }
    
})

let User = mongoose.model('User', UserSchema)

export default User;