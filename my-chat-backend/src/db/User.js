import mongoose, { model } from 'mongoose';

const userSchema = new  mongoose.Schema({
    googleId : {type:String,required:true,unique:true}, //Oauth id
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    profilePic:{type:String},//use can update profile 
    phone:{type:String}, //user can update this 
    bio:{type:String,default:""} , //user can update bio
    interests:{type:[String],default:[]},
    CreatedAt:{type:String,default:Date.now}
});

const User = mongoose.model("User",userSchema);

export default User;
