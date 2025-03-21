import React from 'react';
import {useEffect} from 'react';

import { useNavigate,useLocation } from 'react-router-dom';

export default function RefreshHandler({setIsAuthenticated}) {
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(()=>{
          const data = localStorage.getItem('user-info');
          const token = JSON.parse(data)?.token;
          if(token){
            setIsAuthenticated(true);
            if(location.pathname === '/'|| location.pathname === '/login'){
                navigate('/profile',{replace : false});
            }
          }
    },[location,navigate,setIsAuthenticated]);
     
  return null;
}
