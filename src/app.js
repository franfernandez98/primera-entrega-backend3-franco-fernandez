import express from 'express';
import mongoose from 'mongoose';
import mocksRouter from './routes/mocks.router.js';

const app = express();

app.use(express.json());
app.use('/api/mocks', mocksRouter);

export const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://coder:coderpass@cluster0.xci8eah.mongodb.net/myPets?retryWrites=true&w=majority&appName=Cluster0');
        console.log('✅ MongoDB conectado');
    } catch (err) {
        console.error('❌ Error al conectar MongoDB', err);
    }
};

export default app;