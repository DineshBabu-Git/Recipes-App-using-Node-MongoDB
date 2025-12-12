
require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./config/db');
const recipeRoutes = require('./routes/recipeRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/recipes', recipeRoutes);

// API Status check
app.get('/', (req, res) => res.send({ success: true, message: 'Recipes API is running' }));

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/recipes_db';

connectDB(MONGODB_URI).then(() => {
    app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
});