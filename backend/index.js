const express = require("express")
const dotenv = require("dotenv");
dotenv.config();
const mongoose = require("mongoose");
const cors = require("cors");
const stockRoutes = require("./routes/stockRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: process.env.CLIENT_URL || ['http://localhost:5173', 'https://stock-in-and-out-cxsq.vercel.app/'],
}));
app.use(express.json());

// apis
app.get('/api/health', (req, res) => {
    res.json({status: "OK"});
})
app.use("/api/v1/stocks", stockRoutes);

// Mongo Connection
mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log('Connected to MongoDB !!');
    app.listen(PORT, () => {
        console.log(`Server is running on port: ${PORT}`)
    })
}).catch((error) => {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
})

