import mongoose from "mongoose";

const UserProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  name: { type: String, required: true },
  number : { type: String,default:"" },
  interests: [{ type: String }],
  image: { type: String, default: "" },
  profileCompleted: { type: Boolean, default: false }, 
  email:{type: String, required: true},
  CreatedAt: { type: Date, default: Date.now },
  
});

const UserProfile =  mongoose.model("UserProfile", UserProfileSchema);

export default UserProfile;