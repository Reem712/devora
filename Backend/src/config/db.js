const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("the lin work is", process.env.MONGO_URI); // كاميرا المراقبة
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

module.exports = connectDB;