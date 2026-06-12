const app = require('./app');
const config = require('./config');
const { sequelize } = require('./database/models');

async function start() {
  try {
    await sequelize.authenticate();
    // eslint-disable-next-line no-console
    console.log('✓ Database connection established');

    app.listen(config.port, () => {
      // eslint-disable-next-line no-console
      console.log(`✓ Server running on http://localhost:${config.port}`);
      // eslint-disable-next-line no-console
      console.log(`✓ API docs at http://localhost:${config.port}/api-docs`);
    });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('✗ Unable to start server:', err.message);
    process.exit(1);
  }
}

start();
