import express from 'express';
import User from '../../db/User';
const router = express.Router();
import middleware from '../api/auth';
import multer from 'multer';
const upload = multer({dest:"uploads/"});

//get the user info from database using schema  

router.get('/profile',middleware,async (req,res)=>{
    try{
        const user =await User.findById(req.userId);
    if(!user) return res.status(400).json({message:"user not found does not exixts.."});

    res.json(user);
    }catch(err){
           res.status(500).json({message:"server error"});
    }
});


//this is for update the exixting user in database
router.put('/profile',async (req,res)=>{
    try{
        const {name,bio,interests} = req.body;
        const user = await User.findByIdAndUpdate(req.userId,{name,bio,interests},{new:true});
        res.json(user);
    }catch(err){
        res.status(500).json({message:"server error"}); 
    }
});


router.post("/profile/upload", middleware, upload.single("profilePic"), async (req, res) => {
    try {
      const user = await User.findById(req.userId);
      user.profilePic = `/uploads/${req.file.filename}`;
      await user.save();
      res.json({ profilePic: user.profilePic });
    } catch (err) {
      res.status(500).json({ message: "Error uploading file" });
    }
  });

export default router;