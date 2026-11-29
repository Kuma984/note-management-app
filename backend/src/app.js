const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
const { pool, testConnection } = require('./config/db');
const authRoutes = require('./modules/auth/authRoutes');
const { installNotes } = require('./modules/notes/install');
const advanced = require('./modules/advanced');
const { verifyNoteToken } = require('./modules/advanced/noteAccess');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Essential middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve only user avatars statically; note attachments pass ownership/share/lock checks
app.use('/uploads/avatars', express.static(path.join(__dirname, '../uploads/avatars')));

// Wire TV3 password-unlock token verifier into TV2's note access guard
app.locals.noteSecurity = {
    authorizeLockedNote: ({ req, noteId, userId }) => {
        const token = req.get('x-note-token');
        return verifyNoteToken(token, noteId, userId);
    }
};

// Routes
app.use('/api/auth', authRoutes);
installNotes(app, pool);
advanced.mountRoutes(app);

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'Note Management API is healthy and running',
        timestamp: new Date().toISOString()
    });
});

// Start listening and verify DB connection
const server = app.listen(PORT, async () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`API Base URL: http://localhost:${PORT}/api`);
    await testConnection();
});

// WebSocket real-time collaboration (/ws)
advanced.attachRealtime(server);

module.exports = app;
