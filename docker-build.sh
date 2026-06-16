#!/bin/bash

echo "📦 Building frontend locally..."
cd frontEnd
npm install
npm run build
cd ..

echo "🐳 Building Docker image..."
cat > Dockerfile << 'EOD'
FROM nginx:alpine
COPY frontEnd/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
EOD

docker build -t blockshop .

echo "✅ Build complete!"
echo "🚀 Run with: docker run -p 5173:80 blockshop"
