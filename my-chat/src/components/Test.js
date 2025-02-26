import React from 'react';
//const axios = require('axios');
import io from 'socket.io-client';
import { useEffect,useState } from 'react';
const socket = io.connect("http://localhost:8080");


export default function Test() {
    const [message,setMessage] = useState("");
    const [recieved,setReceived] = useState("");

    const sendMessage =  ()=>{
            socket.emit("send_message",{message});
    }
    
    //listening 
    useEffect(()=>{
          socket.on("receive_message",(data)=> {
            setReceived(data.message);
          });
         
    },[socket])
  return (
    <>
    <div>
         <input type='text' onChange={(e)=>setMessage(e.target.value)}/>
         <button onClick={sendMessage}>send message</button>
         <div>
        
    </div>
    Messages:
        <h1>{recieved}</h1>
    </div>
    
    </>
  )
}
