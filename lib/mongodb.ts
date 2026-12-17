import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

export default async function connectDB() {
  if (!MONGODB_URI) {
    throw new Error("Missing/incorrect MONGODB_URI in .env");
  }
  await mongoose.connect(MONGODB_URI);
  return mongoose;
}
