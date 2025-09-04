const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const session = require('express-session');
const SQLiteStore = require('connect-sqlite3')(session);
const path = require('path');
const { initDatabase } = require('./database/init');
const donorRoutes = require('./routes/donor');
const recipientRoutes = require('./routes/recipient');
const matchingRoutes = require('./routes/matching');
const hospitalRoutes = require('./routes/hospital');
const authRoutes = require('./routes/auth');
const notificationRoutes = require('./routes/notifications');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Session configuration
app.use(session({
    store: new SQLiteStore({
        db: 'sessions.db',
        dir: './database'
    }),
    secret: 'organ-donation-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 } // 24 hours
}));

// Initialize database and start server
async function startServer() {
    try {
        await initDatabase();
        console.log('Database initialized successfully');
        
        // Routes
        app.use('/api/donor', donorRoutes);
        app.use('/api/recipient', recipientRoutes);
        app.use('/api/matching', matchingRoutes);
        app.use('/api/hospital', hospitalRoutes);
        app.use('/api/auth', authRoutes);
        app.use('/api/notifications', notificationRoutes);

        // Serve the main HTML file
        app.get('/', (req, res) => {
            res.sendFile(path.join(__dirname, 'public', 'index.html'));
        });

        // Error handling middleware
        app.use((err, req, res, next) => {
            console.error(err.stack);
            res.status(500).json({ error: 'Something went wrong!' });
        });

        app.listen(PORT, () => {
            console.log(`Organ Donation App running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Failed to initialize database:', error);
        process.exit(1);
    }
}

startServer();
