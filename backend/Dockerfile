# --- Backend Dockerfile ---
FROM node:20-alpine AS base
WORKDIR /app

# Install dependencies (build tools needed for sqlite3 native build).
COPY package*.json ./
RUN apk add --no-cache python3 make g++ \
  && npm install --omit=dev \
  && apk del python3 make g++

COPY . .

ENV NODE_ENV=production
EXPOSE 5000

# Run migrations + seeds, then start.
CMD ["sh", "-c", "npx sequelize-cli db:migrate && npx sequelize-cli db:seed:all || true; node src/server.js"]
