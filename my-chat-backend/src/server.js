import express from 'express';
//import { db, ConnectToDb } from './db.js';
import mongoose from 'mongoose'
import cors from 'cors';
import authRoutes from './routes/api/auth.js';
import profileRoutes from './routes/api/profile.js' ;
import messageRoutes from './routes/api/message.route.js';
import {app,server} from './lib/socket.js';






const PORT = process.env.PORT || 8080;


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads')); 




app.use('/auth', authRoutes);
app.use('/user',profileRoutes);
app.use('/messages',messageRoutes);





app.get('/hello', (req, res) => {
  res.send("Hello from 8080....");
});



(async () => {
  try {
  
      await mongoose.connect(process.env.MONGO_URI, {
          useNewUrlParser: true,
          useUnifiedTopology: true,
          serverSelectionTimeoutMS: 30000,
      });
      console.log('✅ Successfully connected to Database...');

      server.listen(PORT, () => {
          console.log(`🚀 Server running at http://localhost:${PORT}`);
      });
  } catch (error) {
      console.error('❌ Failed to connect to Database. Exiting...', error);
      process.exit(1);
  }
})();