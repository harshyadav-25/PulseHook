import express from 'express';
import {config} from '../shared/config.js';
const app = express();

//JSON request body parsing middleware
app.use(express.json());

//basic health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: "healthy",
        service: "PulseHook API",
    })
});
// handle routers that not exist
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
});

//server start
const PORT = config.port;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
