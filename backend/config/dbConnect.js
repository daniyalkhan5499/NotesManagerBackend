 const mongoose = require("mongoose");

const dbConnect = async () => {
  try {
    const connect = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(
      `✅ Database connected: ${connect.connection.host} / ${connect.connection.name}`
    );
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
    process.exit(1); // Stop the app if DB fails
  }
};

module.exports = dbConnect;
