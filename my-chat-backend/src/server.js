import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

import authRoutes from './routes/api/auth.js';
import profileRoutes from './routes/api/profile.js';
import messageRoutes from './routes/api/message.route.js';
import { app, server } from './lib/socket.js'; // app is express(), server is http.Server

// Setup __dirname for ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 8080;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

// API Routes
app.use('/auth', authRoutes);
app.use('/user', profileRoutes);
app.use('/messages', messageRoutes);


// Serve static frontend
app.use(express.static(path.join(__dirname, '../build')));

// React router fallback for non-API routes
app.get(/^(?!\/(auth|user|messages|uploads)).*/, (req, res) => {
 res.sendFile(path.join(__dirname, '../build/index.html'));
});   

// Optional: test route
app.get('/hello', (req, res) => {
  res.send('Hello from 8080....');
});

// MongoDB connection and start server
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
