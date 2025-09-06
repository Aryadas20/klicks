const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const db = require('../db');

// Registration Route
router.post('/register', async (req, res) => {
    const { email, password } = req.body;
    
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }

    try {
        // Hash the password before storing it
        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = 'INSERT INTO users (email, password) VALUES (?, ?)';
        db.run(sql, [email, hashedPassword], function(err) {
            if (err) {
                if (err.message.includes('UNIQUE constraint failed')) {
                    return res.status(409).json({ message: 'Email already exists.' });
                }
                console.error(err.message);
                return res.status(500).json({ message: 'Server error during registration.' });
            }
            res.status(201).json({ message: 'User registered successfully.' });
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error.' });
    }
});

// Login Route
router.post('/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }

    const sql = 'SELECT * FROM users WHERE email = ?';
    db.get(sql, [email], async (err, user) => {
        if (err) {
            console.error(err.message);
            return res.status(500).json({ message: 'Server error during login.' });
        }
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password.' });
        }

        try {
            // Compare the provided password with the hashed password in the database
            const match = await bcrypt.compare(password, user.password);
            if (!match) {
                return res.status(401).json({ message: 'Invalid email or password.' });
            }

            // Set up the session
            req.session.userId = user.id;
            req.session.email = user.email;

            res.json({ message: 'Logged in successfully.' });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Server error.' });
        }
    });
});

// Logout Route
router.post('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: 'Failed to log out.' });
        }
        res.clearCookie('connect.sid'); // Clear the session cookie
        res.json({ message: 'Logged out successfully.' });
    });
});

// Protected Route for session check
router.get('/dashboard', (req, res) => {
    if (req.session.userId) {
        res.json({ message: `Welcome to the dashboard, ${req.session.email}!`, loggedIn: true });
    } else {
        res.status(401).json({ message: 'Unauthorized.', loggedIn: false });
    }
});

module.exports = router;
