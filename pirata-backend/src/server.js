require('dotenv').config();
const express = require('express');
const cors = require('cors');
const database = require('./database');
const movieRoutes = require('./routes/movies');
const adminRoutes = require('./routes/admin');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/movies', movieRoutes);
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Backend en http://localhost:${PORT}`));