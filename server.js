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
const responsableRoutes = require('./routes/responsableRoute');
const clientRoutes=require('./routes/clientRoute');
const contactRoutes=require('./routes/contactRoute');
const evenementRoutes=require('./routes/evenementRoute');
const crmRoutes=require('./routes/crmRoute');
// const attachementRoutes=require('./routes/attachementRoute');
const planRoutes = require('./routes/planRoute');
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
app.use ('/api/responsable',responsableRoutes);
app.use('/api/contact',contactRoutes);
app.use('/api/evenement',evenementRoutes);
app.use('/api/crm',crmRoutes);
//app.use('/api/attachement',attachementRoutes);
app.use('/api/plan',planRoutes);
<<<<<<< HEAD
=======

>>>>>>> 7079a6b951854fbf4280a5e43f5cf0120fde395b

// Other server configurations...
app.get('/', (req, res) => {
    res.send("Home Page ");
});
// Start the server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
