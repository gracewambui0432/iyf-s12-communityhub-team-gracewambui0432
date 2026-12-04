require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/database');

// Validate required environment variables - Task 23.4
const requiredEnvVars = ['MONGODB_URI', 'JWT_SECRET'];
const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

if (missingVars.length > 0) {
    console.error(`Missing required environment variables: ${missingVars.join(', ')}`);
    console.error('Please check your .env file');
    process.exit(1);
}

const PORT = process.env.PORT || 5000;

// Connect to database, then start server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
    });
}).catch((err) => {
    console.error('Failed to connect to database:', err.message);
    process.exit(1);
});