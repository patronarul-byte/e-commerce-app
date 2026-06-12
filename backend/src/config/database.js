require('dotenv').config();

const base = {
  dialect: process.env.DB_DIALECT || 'sqlite',
  logging: false,
};

function build() {
  if (base.dialect === 'sqlite') {
    return {
      ...base,
      storage: process.env.DB_STORAGE || './data/dev.sqlite',
    };
  }
  return {
    ...base,
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT) || (base.dialect === 'postgres' ? 5432 : 3306),
    database: process.env.DB_NAME || 'ecommerce',
    username: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
  };
}

// sequelize-cli reads development/test/production keys.
const cfg = build();
module.exports = {
  development: cfg,
  test: {
    ...cfg,
    dialect: 'sqlite',
    storage: process.env.TEST_DB_STORAGE || ':memory:',
  },
  production: cfg,
};
