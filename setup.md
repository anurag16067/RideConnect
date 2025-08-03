# Quick Setup Guide

## 🚀 Quick Start

### 1. Clone and Setup Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (copy the content below)
echo "PORT=5000
MONGODB_URI=mongodb://localhost:27017/rideconnect
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development" > .env

# Start backend server
npm run dev
```

### 2. Setup Frontend

```bash
# Open new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start frontend development server
npm run dev
```

### 3. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📋 Prerequisites Checklist

- [ ] Node.js (v14 or higher) installed
- [ ] MongoDB running locally or Atlas connection string
- [ ] npm or yarn package manager

## 🔧 Environment Variables

### Backend (.env file)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/rideconnect
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

### Frontend (vite.config.js already configured)
- Proxy setup for API calls to backend
- No additional environment variables needed

## 🧪 Testing the Application

1. **Register as a Driver:**
   - Go to http://localhost:3000/register
   - Select "Offer rides as a driver"
   - Fill in your details and register

2. **Register as a Passenger:**
   - Open incognito/private window
   - Go to http://localhost:3000/register
   - Select "Find rides as a passenger"
   - Fill in your details and register

3. **Post a Ride (Driver):**
   - Login as driver
   - Click "Post Ride" in navigation
   - Fill in ride details and submit

4. **Request a Ride (Passenger):**
   - Login as passenger
   - Browse available rides
   - Click on a ride to view details
   - Request the ride

5. **Manage Bookings:**
   - Driver: Accept/reject requests in "My Bookings"
   - Passenger: View booking status and contact info when accepted

## 🐛 Troubleshooting

### Backend Issues
- **Port already in use:** Change PORT in .env file
- **MongoDB connection failed:** Check if MongoDB is running
- **JWT errors:** Ensure JWT_SECRET is set in .env

### Frontend Issues
- **API calls failing:** Check if backend is running on port 5000
- **Build errors:** Clear node_modules and reinstall dependencies
- **Proxy issues:** Check vite.config.js proxy configuration

### Common Commands
```bash
# Backend
cd backend
npm install
npm run dev

# Frontend
cd frontend
npm install
npm run dev

# Clear and reinstall (if issues)
rm -rf node_modules package-lock.json
npm install
```

## 📱 Features to Test

- ✅ User registration (driver/passenger)
- ✅ User login/logout
- ✅ Post rides (driver)
- ✅ Browse and search rides
- ✅ Request rides (passenger)
- ✅ Accept/reject bookings (driver)
- ✅ View booking status
- ✅ Contact information sharing (accepted bookings)
- ✅ Cancel bookings
- ✅ Responsive design

## 🎯 Next Steps

1. **Add more features:**
   - Real-time notifications
   - Payment integration
   - Rating system
   - Chat functionality

2. **Deploy to production:**
   - Set up MongoDB Atlas
   - Deploy backend to Heroku/Railway
   - Deploy frontend to Vercel/Netlify

3. **Add testing:**
   - Unit tests for API endpoints
   - Integration tests
   - E2E tests with Cypress

---

**Happy coding! 🚗💨** 