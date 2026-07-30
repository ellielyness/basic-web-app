// Imports
import express from 'express';
import cors from 'cors';
import "dotenv/config";

// We making an app lads lets gooooo
const app = express();
app.use(cors());
app.use(express.json());

// Endpoints
app.get('/', (req,res) => {
    console.log(`Get request recieved to "/" from ${req.ip}`)
    res.status(200);
    res.send("OK");
})

// Listen Loop
app.listen(process.env.PORT,()=>{
    console.log(`App listening on port ${process.env.PORT}`);
})