import mongoose from "mongoose";

const MessageSchema = new mongoose.Schema(
  {
    sender: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    receiver: { type: mongoose.Schema.Types.ObjectId, ref: "User",required:true},
    roomId: { type: String }, 
    text: { type: String, required: true },
    message: { type: String, default: "" },
    image: { type: String, default: "" }, // For file sharing
    timestamp: { type: Date, default: Date.now },
    seen: { type: Boolean, default: false }
  },
  { timestamps: true } // Automatically add createdAt and updatedAt
);

export default mongoose.model("Message", MessageSchema);
