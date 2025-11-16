#!/bin/bash

# Fix template strings in all JS files
find /app/frontend/src/pages -name "*.js" -type f -exec sed -i 's/\\`\\{BACKEND_URL}/`${BACKEND_URL}/g' {} \;
find /app/frontend/src/pages -name "*.js" -type f -exec sed -i 's/BACKEND_URL}\/api\\`/BACKEND_URL}\/api`/g' {} \;

echo "Template strings fixed!"
