const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const swaggerUi = require('swagger-ui-express');

const config = require('./config');
const routes = require('./modules');
const swaggerSpec = require('./docs/swagger');
const { apiLimiter } = require('./middlewares/rateLimiter');
const { notFound, errorHandler } = require('./middlewares/error');

const app = express();

// Security & infrastructure middleware.
app.use(helmet());
app.use(cors({ origin: config.clientUrl, credentials: true }));
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (config.env !== 'test') {
  app.use(morgan('dev'));
}

// Swagger docs.
app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, { customSiteTitle: 'E-Commerce API Docs' })
);
app.get('/api-docs.json', (_req, res) => res.json(swaggerSpec));

// API routes (rate-limited).
app.use(config.apiPrefix, apiLimiter, routes);

app.get('/', (_req, res) =>
  res.json({
    success: true,
    message: 'E-Commerce API',
    docs: '/api-docs',
    api: config.apiPrefix,
  })
);

// Error handling.
app.use(notFound);
app.use(errorHandler);

module.exports = app;
