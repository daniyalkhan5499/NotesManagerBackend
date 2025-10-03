 const express = require("express");
 const dotenv = require("dotenv");
 const dbConnect = require("./config/dbConnect");
 const authRoutes=require("./routes/authRoutes");
 const userRoutes = require("./routes/userRoutes");
 const projectRoutes = require("./routes/projectRoutes");
 const taskRoutes = require("./routes/taskRoutes");
 
 dotenv.config();
 
 const app = express();
 app.use(express.json());
 
 // Connect to DB
 dbConnect();
 
 // Test route
 app.use("/api/auth",authRoutes);
 app.use("/api/users", userRoutes);
 app.use("/api/projects", projectRoutes);
 app.use("/api/tasks", taskRoutes);
 
 // Start server
 const PORT = process.env.PORT || 7001;
 app.listen(PORT, () =>
   console.log(`🚀 Server running on http://localhost:${PORT}`)
 );
 