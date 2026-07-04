const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');

// Load environment variables from .env file
dotenv.config();

// Import Route Files
const visitorRoutes = require('./routes/visitorRoutes');

// Initialize Express app
const app = express();

// ==========================================
// Middleware Configuration
// ==========================================

// Body parser to read JSON data from requests
app.use(express.json());

// Enable Cross-Origin Resource Sharing (CORS) for frontend communication
app.use(cors());

// HTTP request logger middleware for development
app.use(morgan('dev'));

// ==========================================
// Route Mounting
// ==========================================

// Mount visitor routes to the /api/visitors path
app.use('/api/visitors', visitorRoutes);

// Simple test route to verify server is running
app.get('/', (req, res) => {
  res.status(200).json({ 
    success: true, 
    message: 'Welcome to the Secure Society API. The server is up and running!' 
  });
});

// ==========================================
// Database Connection & Server Initialization
// ==========================================

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error('Error: MONGO_URI is not defined in your .env file.');
  process.exit(1); // Stop the server if there's no DB connection string
}

// Connect to MongoDB
mongoose 
  .connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully.');
    
    // Start listening to requests ONLY after database connection is successful
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error(`MongoDB Connection Error: ${err.message}`);
    process.exit(1); // Exit process with failure
  });