import mongoose from "mongoose";

const connectDB = async() =>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully")
        
    } catch (error) {
        console.message("FAiled to connect to he DB", error.message)
        process.exit(1)
    }
}

export default connectDB;