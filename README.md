# RideConnect - Car Ride Sharing Platform

A full-stack web application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) for car ride sharing, similar to TrucksUp but for car rides.

## 🎯 Features

### 🔐 Authentication
- JWT-based login & registration system
- User registration as driver or passenger
- Password hashing with bcrypt
- Protected routes and middleware

### 🛣️ Driver Features
- Post new rides with details (from, to, date, time, seats, price)
- View and manage ride requests
- Accept or reject passenger requests
- Update ride details
- Cancel rides

### 👤 Passenger Features
- Search rides with filters (from/to/date/price)
- Request rides with seat selection
- View upcoming confirmed rides
- Cancel unaccepted bookings
- Message drivers

### ☎️ Secure Contact Sharing
- Phone numbers only shared after booking acceptance
- Secure API endpoints for contact information
- Copy-to-clipboard functionality

## 🚀 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React.js** - UI library
- **React Router** - Client-side routing
- **TailwindCSS** - Styling
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Lucide React** - Icons
- **Vite** - Build tool

## 📁 Project Structure

```
RideConnect/
├── backend/                 # Backend API
│   ├── config/             # Database configuration
│   ├── controllers/        # Route controllers
│   ├── middlewares/        # Authentication & error handling
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API routes
│   ├── server.js           # Main server file
│   └── package.json
├── frontend/               # React frontend
│   ├── src/
│   │   ├── api/           # API calls
│   │   ├── components/    # Reusable components
│   │   ├── context/       # React context
│   │   ├── pages/         # Page components
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/rideconnect
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

4. Start the development server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000` and the backend on `http://localhost:5000`.

## 📖 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Rides
- `GET /api/rides` - Get all rides (with filters)
- `GET /api/rides/:id` - Get ride by ID
- `POST /api/rides` - Post new ride (driver only)
- `GET /api/rides/my-rides` - Get driver's rides
- `PUT /api/rides/:id` - Update ride
- `PUT /api/rides/:id/cancel` - Cancel ride

### Bookings
- `POST /api/bookings` - Request a ride (passenger only)
- `GET /api/bookings/my-bookings` - Get user's bookings
- `GET /api/bookings/ride-requests/:rideId` - Get ride requests (driver only)
- `PUT /api/bookings/:id/accept` - Accept booking
- `PUT /api/bookings/:id/reject` - Reject booking
- `PUT /api/bookings/:id/cancel` - Cancel booking
- `GET /api/bookings/:id/contact-info` - Get contact info (accepted bookings only)

## 🔒 Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- Protected routes with middleware
- Input validation and sanitization
- CORS configuration
- Secure contact information sharing

## 🎨 UI/UX Features

- Responsive design with TailwindCSS
- Modern, clean interface
- Real-time notifications with toast messages
- Loading states and error handling
- Mobile-friendly navigation
- Intuitive booking flow

## 🚀 Deployment

### Backend Deployment
1. Set up environment variables for production
2. Use a process manager like PM2
3. Set up MongoDB Atlas or production MongoDB
4. Configure CORS for your frontend domain

### Frontend Deployment
1. Build the project: `npm run build`
2. Deploy to Vercel, Netlify, or any static hosting service
3. Update API base URL for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support, please open an issue in the GitHub repository or contact the development team.

---

**RideConnect** - Connecting drivers and passengers for better journeys! 🚗✨ 