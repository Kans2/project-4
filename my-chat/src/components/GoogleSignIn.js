import React from 'react';
import {useGoogleLogin} from '@react-oauth/google';
import { googleAuth } from './api';
import {useNavigate} from 'react-router-dom';

export default function GoogleSignIn() {
    const navigate = useNavigate();

    const responseGoogle = async (authResult) =>{
        try {
            if(authResult ['code']){
                
                const result = await googleAuth(authResult['code']);

                const {googleId,email,name,image,CreatedAt,status}= result.data.user;
                 
                const token = result.data.token;
                
                const obj = {email,name,image,token,CreatedAt,status};

                localStorage.setItem('user-info',JSON.stringify(obj));
                 
                navigate('/profile');

            }
        } catch (error) {
            console.log('Error while requsting google code:',error);

        }
    }

    const googleLogin = useGoogleLogin ({
        onSuccess : responseGoogle,
        onError : responseGoogle ,
        flow: 'auth-code'
    })
  return (
    <div>
        <button onClick={googleLogin}>Log in with google</button>
    </div>
  )
}
