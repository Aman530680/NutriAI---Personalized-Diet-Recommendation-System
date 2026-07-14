const mongoose = require('mongoose');

const connectDB = async () => {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/nutriai_db';
    console.log('[DB] Attempting to connect to:', uri);
    try {
        await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
        });
        console.log('✅ MongoDB connected successfully.');
    } catch (error) {
        console.error('❌ MongoDB Connection Error:');
        console.error('Message:', error.message);
        console.error('Code:', error.code);
        console.error('Name:', error.name);
        console.error('Stack:', error.stack);
        console.error('Full error object:', JSON.stringify(error, Object.getOwnPropertyNames(error), 2));
        process.exit(1);
    }
};

module.exports = { connectDB };
