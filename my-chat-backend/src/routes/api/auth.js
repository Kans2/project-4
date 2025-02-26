
import jwt from 'jsonwebtoken';
import {OAuth2Client} from 'google-auth-library';
import User from '../../db/User.js';
import { Router } from 'express';


const router = Router();


const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);



router.post('/google',async (req,res)=>{
    const {token} = req.body;  //base on token we verify the user within database
   try{
     
    //verify token
    const ticket = await client.verifyIdToken({
        idToken:token,
        audience:process.env.GOOGLE_CLIENT_ID,
    });
    
    //user extract
    const {sub,email,name,picture} = ticket.getPayload();
    
    let user = await User.findOne({googleId: sub});

    if(!user){
        user = new User({
            googleId : sub,
            name,
            email,
            profilePic:picture,
        });
        await user.save();
    }

    //Jwt user session
    const authToken = jwt.sign({userId:user.id},process.env.JWT_SECRET,{expiresIn:"7d"});

    res.json({ authToken, user });
   }catch(err){
    console.error("Google login err:",err);
    res.status(400).json({message:"Invalid Google Token"});
   }

    

});








export default router;


