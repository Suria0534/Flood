const express = require("express")
const mongoose = require("mongoose")
import dotenv from 'dotenv';
const cors = require("cors")
import authRoutes from './routes/authRoutes.js'; // adjust path if needed
import victimRoutes from './routes/victimRoutes.js';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/victim', victimRoutes);
const PORT = process.env.PORT || 5000;

// ⬇️ MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((error) => {
    console.error('❌ MongoDB connection failed:', error);
  });
