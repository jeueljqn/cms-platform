# apps/api/Dockerfile
FROM node:20-alpine AS builder

WORKDIR /app

# Copy dependency manifests
COPY package*.json ./
RUN npm install --production

# Copy the API source
COPY . .

# Generate Prisma client
RUN npx prisma generate

# Expose API port
EXPOSE 3000

# Start the Next.js API
CMD ["npm", "run", "start"]
