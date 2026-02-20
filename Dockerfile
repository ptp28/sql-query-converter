FROM node:20-alpine AS base
WORKDIR /app

# Stage 1: Builder
# Installs dependencies and builds the project
FROM base AS builder
# Copy package manifests first for caching
COPY package*.json ./
COPY packages/api-contract/package.json ./packages/api-contract/
COPY packages/ast-plpgsql/package.json ./packages/ast-plpgsql/
COPY packages/ast-postgres/package.json ./packages/ast-postgres/
COPY packages/converter/package.json ./packages/converter/
COPY packages/ir/package.json ./packages/ir/
COPY packages/validator-tsql/package.json ./packages/validator-tsql/
COPY apps/api/package.json ./apps/api/
COPY apps/web/package.json ./apps/web/

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build all packages and apps
RUN npm run build

# Stage 2: API Runner
# Runs the Node.js API
FROM base AS api
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages ./packages
COPY --from=builder /app/apps/api ./apps/api

WORKDIR /app/apps/api
ENV PORT=4000
EXPOSE 4000
CMD ["npm", "run", "start"]

# Stage 3: Web Runner
# Serves the React app using Nginx
FROM nginx:alpine AS web
COPY --from=builder /app/apps/web/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
