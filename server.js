const express = require('express');
const app = express();
const PORT = process.env.PORT || 10000;
const bountyRoutes = require('./routes/bountyRoutes');

// Middleware for parsing JSON
app.use(express.json());
app.use('/api', bountyRoutes);

// Basic test route
app.get('/', (req, res) => {
    res.send('Bounty Radar Backend is running!');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

