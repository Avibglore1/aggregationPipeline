import app from "./app.js";
import { connectDB } from "./config/db.js";
import { startChangeStream } from "./services/changeStream.service.js";

const PORT = 3000;

async function startServer(){
    try {
        await connectDB();
        startChangeStream();

        app.listen(PORT, ()=>{
            console.log(`🚀 Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error(`❌ Error starting server:`, error)
    }
}

startServer();