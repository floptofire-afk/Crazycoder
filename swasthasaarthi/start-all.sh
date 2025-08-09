#!/bin/bash

echo "🏥 Starting SwasthaSaarthi Healthcare System..."
echo "================================================"

# Function to check if port is available
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null ; then
        echo "Port $1 is already in use"
        return 1
    else
        return 0
    fi
}

# Install dependencies for doctor web panel
echo "📦 Installing Doctor Web Panel dependencies..."
cd doctor-web-panel
npm install
cd ..

# Install dependencies for admin dashboard  
echo "📦 Installing Admin Dashboard dependencies..."
cd admin-dashboard
npm install
cd ..

echo ""
echo "🚀 Starting all applications..."
echo "================================"

# Start Doctor Web Panel (Port 3000)
echo "🩺 Starting Doctor Web Panel on http://localhost:3000"
cd doctor-web-panel
npm start &
DOCTOR_PID=$!
cd ..

# Wait a moment
sleep 3

# Start Admin Dashboard (Port 3001)
echo "📊 Starting Admin Dashboard on http://localhost:3001"
cd admin-dashboard
PORT=3001 npm start &
ADMIN_PID=$!
cd ..

echo ""
echo "✅ All applications started successfully!"
echo "========================================"
echo "🩺 Doctor Panel:    http://localhost:3000"
echo "📊 Admin Dashboard: http://localhost:3001"
echo ""
echo "Demo Credentials:"
echo "Doctor Panel - Username: dr.priya, Password: doctor123"
echo "Admin Panel  - Username: admin.phc, Password: admin123"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for user to stop
wait