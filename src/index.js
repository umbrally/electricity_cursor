const express = require('express');
const electricityRoute = require('./routes/electricityRoute');

const app = express();

app.use(express.json());
app.use('/api/electricity', electricityRoute);

const PORT = process.env.PORT || 3000;

const startServer = (port = PORT, callback) =>
  app.listen(port, () => {
    if (typeof callback === 'function') {
      callback(port);
    } else {
      // eslint-disable-next-line no-console
      console.log(`Electricity API server is running on port ${port}`);
    }
  });

if (require.main === module) {
  startServer();
}

module.exports = app;
module.exports.startServer = startServer;

