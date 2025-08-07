import app from './app.js';
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
import bookRoutes from './routes/bookRoutes.js';