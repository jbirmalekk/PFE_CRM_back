// server.js
require('dotenv').config();
const express = require('express');
const app = express();
const userRoutes = require('./routes/userRoute');
const authRoutes = require('./routes/authRoute');
const dbConnection = require('./config/database');

dbConnection();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// Use the user routes
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);

// Other server configurations...
app.get('/', (req, res) => {
    res.send("Home Page ");
});
// Start the server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
