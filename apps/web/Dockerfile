# apps/web/Dockerfile
FROM node:20-alpine AS builder

WORKDIR /app

# Copy dependency manifests
COPY package*.json ./
RUN npm install --production

# Copy the web source
COPY . .

# Build Astro site
RUN npm run build

# Expose web port
EXPOSE 4321

# Start the Astro web server
CMD ["npm", "run", "preview"]
