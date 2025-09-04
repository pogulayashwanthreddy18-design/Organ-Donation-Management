#!/bin/bash

echo "Starting Organ Donation Platform..."
echo ""
echo "Installing dependencies..."
npm install
echo ""
echo "Initializing database..."
npm run init-db
echo ""
echo "Starting the application..."
npm start
