import React from 'react';
import {useGoogleLogin} from '@react-oauth/google';
import { googleAuth } from './api';
import {useNavigate} from 'react-router-dom';
import {toast} from 'react-hot-toast';
import styled from 'styled-components';
import { FcGoogle } from 'react-icons/fc'; 
import { useAuthStore } from '../store/useAuthStore';


const GoogleButton = styled.button`
  display: flex;
  align-items: center;
  gap: 12px;
  background-color: #fff;
  color: #000;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 12px 24px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease-in-out, border-color 0.2s ease-in-out;

  &:hover {
    background-color: #f8f9fa;
    border-color: #ccc;
  }

  &:focus {
    outline: none;
    border-color: #007bff; /* Or your primary color */
    box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25); /* Optional focus ring */
  }

  svg {
    font-size: 1.5rem;
  }
`;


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

                useAuthStore.getState().checkAuth(); // update Zustand store

                navigate('/profile'); // navigate after state is synced
                
                toast.success('Login successfull');

             
                 
            }
        } catch (error) {
            console.log('Error while requsting google code:',error);
            toast.error('try again');

        }
       
    }

    const googleLogin = useGoogleLogin ({
        onSuccess : responseGoogle,
        onError : responseGoogle ,
        flow: 'auth-code'
    })
  return (
    <div>
       <GoogleButton onClick={googleLogin}>
        <FcGoogle />
        Continue with Google
      </GoogleButton>
    </div>
  )
}
