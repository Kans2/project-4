
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
//import {BrowserRouter} from 'react-router-dom';
import  {GoogleOAuthProvider} from "@react-oauth/google"; 


//import AuthProvider from './context/AuthProvider.js';


console.log('indexjs rednering....'); 

const root = ReactDOM.createRoot(document.getElementById('root'));

const GOOGLE_CLIENT_ID = process.env.REACT_APP_GOOGLE_CLIENT_ID;

root.render(

  <React.StrictMode>

  
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
   
      <App/>

    </GoogleOAuthProvider>
    
   

   
  </React.StrictMode>
 
);

reportWebVitals();
