const healthCheck = (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Aviyakt backend is running",
    timestamp: new Date(),
  });
};

module.exports = { healthCheck };