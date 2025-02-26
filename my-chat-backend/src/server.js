import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import ConnectDb from './db/Connectdb.js';
import authRoutes from './routes/api/auth.js';

const app = express();
dotenv.config();

ConnectDb();

app.use(cors()); 
app.use(express.json()); 

app.use('/auth', authRoutes); 


//const http = require('http');
//const cors = require('cors');
//const {Server} = require('socket.io');
//const {v4:uuid} = require('uuid');
//app.use(cors());


//const server = http.createServer(app);

//const io = new Server(server,{
//    cors:{
//        origin:"http://localhost:3000",
//        methods:"GET,POST"
//    }
//});

//connecting the user
//io.on("connection",(socket)=>{
      
  //  console.log(`User connected ${socket.id}`);
    
    
    //for receiving the emiit message from client
    //socket.on("send_message",(data)=>{
     //
       //socket.broadcast.emit("receive_message",data);
    //});
//});

const PORT = process.env.PORT || 8080;


app.listen(PORT,()=>{
    console.log(`Server running at ${PORT}`);
})