import dotenv from 'dotenv';
dotenv.config();
import axios from "axios";
import {oauth2client} from '../utils/googleConfig.js';
import User from "../db/User.js";
import jwt from 'jsonwebtoken';
import { AwsClient } from 'google-auth-library';


const googleLogin = async (req, res) => {
    try {
        const { code } = req.query;
        console.log("Authorization Code:", code);

        const googleRes = await oauth2client.getToken(code);
       

        oauth2client.setCredentials(googleRes.tokens);

        const userRes = await axios.get(`https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${googleRes.tokens.access_token}`);
   

        const { id,email, name, picture } = userRes.data;

        let user = await User.findOne({ email });


        if (!user) {
            user = await User.create({
                googleId: id,
                name,
                email,
                image: picture,
            });
           
        }
        const { _id } = user;
        const token = jwt.sign({ _id, email }, process.env.JWT_SECRET);

        return res.status(200).json({
            message: "Success",
            token,
            user,
        });
    } catch (error) {
        console.error("Google Login Error:", error);
        res.status(500).json({
            message: "Internal server error",
        });
    }
};

export {googleLogin};