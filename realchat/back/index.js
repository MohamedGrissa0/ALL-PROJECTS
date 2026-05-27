// Import necessary modules
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const express = require("express");

// Import routes
const authRoute = require("./Routes/auth");


// Load environment variables from .env file
dotenv.config();

// Create the Express application
const app = express();

// Apply middlewares
app.use(bodyParser.json()); // Parse incoming request bodies in JSON format
app.use(cors()); // Enable Cross-Origin Resource Sharing for all routes
app.use(express.json()); // Middleware to parse JSON request bodies

// Define API routes
app.use("/api/auth", authRoute);


// Define the port (from environment variables or default to 5000)
const PORT = process.env.PORT || 5000;

// Function to start the server and connect to MongoDB
const startServer = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB");

    // Start the Express server
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    // Log the error and exit the process if the connection to MongoDB fails
    console.error("Failed to connect to MongoDB", error);
    process.exit(1); // Exit the process with a failure code
  }
};

// Call the function to start the server
startServer();
