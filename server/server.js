import connectDB from "./config/database.js";
import app from "./app.js";
import "dotenv/config"

 const PORT = process.env.PORT || 3000

 const startServer = async () =>{
    await connectDB();
    app.listen(PORT, () =>{
        console.log(`sever running on port ${PORT}`)
    })

 }

 startServer()