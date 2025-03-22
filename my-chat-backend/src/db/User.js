import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    googleId: { type: String, required: true, unique: true }, // OAuth id
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    image: { type: String }, // User can update profile
    status: {
        type: Number,
        default: 1, // 1 = Active, 0 = Inactive, 2 = Pending
    },
    CreatedAt: { type: Date, default: Date.now },
});

const User = mongoose.model("User", userSchema);

export default User;
