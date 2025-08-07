import express from 'express';
import bookRoutes from './routes/bookRoutes.js';
import logger from './middleware/logger.js';

const app = express();
app.use(express.json());
app.use(logger);

app.use('/api', bookRoutes);

export default app; // Keep this if you are using a separate server.js to start the app