const mongoose = require("mongoose");
require("dotenv").config();

async function fixDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const db = mongoose.connection.db;
    const collection = db.collection("orders");
    
    console.log("Dropping index orderId_1...");
    await collection.dropIndex("orderId_1");
    console.log("Index dropped successfully!");
  } catch (err) {
    console.error("Error:", err);
  } finally {
    mongoose.disconnect();
  }
}

fixDB();
