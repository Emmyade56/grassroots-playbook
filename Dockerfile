# ---- Build stage ----
FROM node:20-alpine AS build

WORKDIR /app

# Install deps first for better layer caching
COPY package*.json ./
RUN npm install

# Copy the rest of the source and build
COPY . .
RUN npm run build

# ---- Serve stage ----
FROM nginx:1.27-alpine

# Custom nginx config so client-side routing (if added later) doesn't 404 on refresh
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Vite's default build output directory
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
