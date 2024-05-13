// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors'); // Import the cors module
const app = express();
const userRoutes = require('./routes/userRoute');
const authRoutes = require('./routes/authRoute');
const groupRoutes = require('./routes/groupRoute');
const permissionRoutes=require('./routes/permissionRoute');
const categorieRoutes = require('./routes/categorieRoute');
const clientRoutes=require('./routes/clientRoute');
const dbConnection = require('./config/database');

dbConnection();
var corsOptions = {
    origin: "http://localhost:3000",
};
  
app.use(cors(corsOptions));
  
app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.header(
      "Access-Control-Allow-Headers",
      "Origin, X-Requested-With, Content-Type, Accept"
    );
    next();
});

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// Use the user routes
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/group', groupRoutes);
app.use('/api/permission',permissionRoutes);
app.use('/api/categorie',categorieRoutes);
app.use('/api/client',clientRoutes);

// Other server configurations...
app.get('/', (req, res) => {
    res.send("Home Page ");
});
// Start the server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
