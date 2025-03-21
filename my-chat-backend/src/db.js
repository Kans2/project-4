import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

let db; // Global variable for database connection

async function ConnectToDb() {
  try {
    const client = new MongoClient(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      ssl: true, // Ensure SSL is enabled
    
      serverSelectionTimeoutMS: 30000, // Increase timeout to 30s
    });

    await client.connect();
    console.log("✅ Connected to MongoDB!");
    
    db = client.db("chat-app-db"); // Assign database instance

    return db; // Return the database instance
  } catch (err) {
    console.error("❌ MongoDB Connection Failed:", err);
    process.exit(1); // Exit process if DB connection fails
  }
}

export { db, ConnectToDb };
