# Multi-stage Dockerfile for building and serving the Vite + React app
# Stage 1: build
FROM node:20-alpine AS build
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json* ./
COPY pnpm-lock.yaml* ./
# Use `npm ci` when a lockfile exists for reproducible installs; fall back to `npm install` otherwise.
# Add `--legacy-peer-deps` to avoid peer dependency failures inside the build.
RUN sh -c 'if [ -f package-lock.json ]; then npm ci --silent --legacy-peer-deps; else npm install --silent --legacy-peer-deps; fi'

# Copy source and build
COPY . .
RUN npm run build

# Stage 2: serve with nginx
FROM nginx:stable-alpine AS production
COPY --from=build /app/dist /usr/share/nginx/html

# Remove default nginx config and add a basic one for SPA routing
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["/usr/sbin/nginx","-g","daemon off;"]
