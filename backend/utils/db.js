import mongoose from "mongoose";

let isConnected = false;

const connectDB = async () => {
    if (isConnected || mongoose.connection.readyState === 1) {
        return;
    }

    try {
        await mongoose.connect(process.env.MONGODB_URI);
        isConnected = true;
        console.log(mongoose.connection.name);
        console.log("mongodb connected successfully");
    } catch (error) {
        console.log("MongoDB connection error:", error);
        throw error;
    }
};

export default connectDB;
