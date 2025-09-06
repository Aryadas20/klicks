const express = require('express');
const cors = require('cors');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth');
require('./db'); // This runs the database connection and table creation

const app = express();
const PORT = 5000;

// Middleware setup
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:3000', // Allow requests from your React app
    credentials: true, // Allow cookies to be sent with requests
}));

// Session middleware
app.use(session({
    secret: 'my-super-secret-key', // Use a secure secret in a real app
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, // Set to true if you are using HTTPS
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24 // 24 hours
    }
}));

// Use the authentication routes
app.use('/api', authRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
