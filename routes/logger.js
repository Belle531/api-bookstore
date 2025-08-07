function logger(req, res, next) {
  // Example log: [2025-08-07T12:00:00Z] GET /api/books
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
}

export default logger;