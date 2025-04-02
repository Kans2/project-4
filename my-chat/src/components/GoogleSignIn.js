import React from 'react';
import {useGoogleLogin} from '@react-oauth/google';
import { googleAuth } from './api';
import {useNavigate} from 'react-router-dom';
import {toast} from 'react-hot-toast';
export default function GoogleSignIn() {
    const navigate = useNavigate();

    const responseGoogle = async (authResult) =>{
        try {
            if(authResult ['code']){
                
                const result = await googleAuth(authResult['code']);

                const {_id,email,name,image,CreatedAt,status}= result.data.user;
                 
                const token = result.data.token;
                
                const obj = {_id,email,name,image,token,CreatedAt,status};

                localStorage.setItem('user-info',JSON.stringify(obj));
                toast.success('Loggedin Succesfully');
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
