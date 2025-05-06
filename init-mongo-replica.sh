#!/bin/bash

CONTAINER_NAME="cash-cash-hero-mongo"

echo "🔍 Checking replica set status in $CONTAINER_NAME..."

# Wait for MongoDB to be available
until docker exec "$CONTAINER_NAME" mongosh --quiet --eval "db.adminCommand('ping')" &>/dev/null; do
  echo "⏳ Waiting for MongoDB to start..."
  sleep 2
done

# Check if replica set is already initiated
REPL_STATUS=$(docker exec "$CONTAINER_NAME" mongosh --quiet --eval "rs.status().ok" || echo "0")

if [ "$REPL_STATUS" == "1" ]; then
  echo "✅ Replica set is already initialized."
else
  echo "⚙️  Initializing replica set..."
  docker exec "$CONTAINER_NAME" mongosh --quiet --eval '
    rs.initiate({
      _id: "rs0",
      members: [{ _id: 0, host: "localhost:27017" }]
    })
  '
  echo "✅ Replica set initiated."
fi
