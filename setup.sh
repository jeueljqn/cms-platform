#!/usr/bin/env bash
set -e
echo "Installing dependencies for api and web..."
npm install --prefix apps/api
npm install --prefix apps/web
echo "Generating Prisma client and running migrations..."
cd apps/api
npx prisma generate || true
if [ -f prisma/schema.prisma ]; then
  npx prisma migrate deploy || true
fi
cd -
echo "Starting Docker Compose (Postgres, Redis, API, Web)..."
docker compose up --build
