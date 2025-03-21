import express from 'express';
import User from '../../db/User.js';
import UserProfile from '../../db/UserProfile.js';
import authMiddleware from '../../middleware/authMiddleware.js';
const router = express.Router();

import multer from 'multer';
import path from 'path';



// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: './uploads/', // Store files in the 'uploads' folder
  filename: function (req, file, cb) {
      cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

// Route to handle profile updates
router.post('/newprofile', authMiddleware ,upload.single('image'), async (req, res) => {
  try {
      const { name, number, interests } = req.body;
      const image = req.file ? `/uploads/${req.file.filename}` : null; // Store the image path

      // Find the user by email from the user model.
      const user = await User.findOne({email: req.user.email});

      if(!user){
          return res.status(404).json({message: "User not found"});
      }

      // Check if a profile already exists for the user
      let userProfile = await UserProfile.findOne({ userId: user._id });

      if (userProfile) {
          // Update existing profile
          userProfile.name = name;
          userProfile.email = req.user.email;
          userProfile.number = number;
          userProfile.interests = interests;
          if (image) {
              userProfile.image = image;
          }
          userProfile.profileCompleted = true;
          await userProfile.save();
      } else {
          // Create a new profile
          userProfile = new UserProfile({
              userId: user._id,
              name,
              email: req.user.email,
              number,
              interests,
              image,
              profileCompleted: true,
          });
          await userProfile.save();
      }

      res.status(200).json({ message: 'Profile updated successfully' });
  } catch (error) {
      console.error('Error updating profile:', error);
      res.status(500).json({ message: 'Internal server error' });
  }
});


/*
// Create or update user profile
router.post('/update', verifyToken, async (req, res) => {
  try {
    const { name, bio, interests, phone, profilePic } = req.body;
    

    let profile = await UserProfile.findOne({ userId: req.user.id });

    if (profile) {
      // Update existing profile
      profile.name = name;
      profile.bio = bio;
      profile.interests = interests;
      profile.phone = phone;
      profile.profilePic = profilePic;
    } else {
      // Create new profile
      profile = new UserProfile({ userId: req.user.id, name, bio, interests, phone, profilePic });
    }

    await profile.save();
    res.json(profile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});
/*
router.post("/profile/upload", authMiddleware, upload.single("profilePic"), async (req, res) => {
    try {
      const user = await User.findById(req.user.id);
      user.profilePic = `/uploads/${req.file.filename}`;
      await user.save();
      res.json({ profilePic: user.profilePic });
    } catch (err) {
      res.status(500).json({ message: "Error uploading file" });
    }
  }); 
  
// Set up storage
const storage = multer.diskStorage({
  destination: "./uploads/",
  filename: (req, file, cb) => {
    cb(null, `${req.user.id}-${Date.now()}${path.extname(file.originalname)}`);
  },
});

const upload = multer({ storage });

// Ensure authentication middleware is used
router.post("/upload", authMiddleware, upload.single("profilePic"), async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.profilePic = `/uploads/${req.file.filename}`;
    await user.save();

    res.json({ profilePic: user.profilePic, message: "Profile picture updated successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error uploading profile picture" });
  }
});

*/
export default router;
