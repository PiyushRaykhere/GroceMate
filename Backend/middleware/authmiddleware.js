import express from 'express'
import 'dotenv/config'
import jwt from 'jsonwebtoken'

let authmiddleware = express.Router();

authmiddleware.use((req, res, next)=>{

    // const token = req.header('Authorization')
    // if(!token) return res.json({message:"No Token"});


    // // compare the token-----------
    //   jwt.verify(token, process.env.JWT_SECRET, (err,user)=>{
    //     if(err) return res.json({message:" Token is invaild"})
    //     req.user = user;
    //     next()
    //   })
    
    setTimeout(()=>{
        next();
    },500)
})

export default authmiddleware;

