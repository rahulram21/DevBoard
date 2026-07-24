import express from 'express';
import router from './src/routes/index.js';
import connectDB from './src/DB/db-config.js';
import dotenv from 'dotenv'

//setup dotenv
dotenv.config();
//create express instance
const app = express();
//allow express to use json for formatting
app.use(express.json());
//connect to Mongo
connectDB();
//first request - sample
app.get('/', (req, res) => {
    res.send('Api is running');
})
//actual route
app.use('/api', router)

app.listen(3000, () => {
    console.log("Server running in port 3000");
})