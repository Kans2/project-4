import React from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
export default function SignUp() {

const [mail,setMail] = useState (' ');
const [password ,setPassword] = useState(' ');
const [confirm,setConfirm] = useState(' ');
const [err,Seterr ] = useState(' ');


  return (
    <>
    <div className='row m-0 p-0'>
    <div className='col-lg-6 col-md-12 col-2'>
    <form id='signup-form'>
    {err && <p>{err}</p>}
    <div>SignUp</div>
    <div>
      <label>Email :</label>
      
      <br></br>
      <input 
      value={mail}
      onChange={(e) => setMail(e.target.value)}
      type='email'     
      />
    </div>
    <div>
      <label>Password :</label>
      <br></br>
      <input 
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      type='password'     
      />
      </div>
      <div>
      <label>confirmPassword :</label>
      <br></br>
      <input 
      value={confirm}
      onChange={(e) => setConfirm(e.target.value)}
      type='password'    
      />
     </div>
    <div className='user-signup'>
      <button>Signup</button>
      <Link to='/login'>Already have an account?log in</Link>
    </div>
    </form>
    </div>
    <div className='col-lg-6 col-md-12 col-12'>

    </div>
    </div>
   
    
    </>


  )
}
