# Quick Setup Guide

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (installed and running)
- npm or yarn

## Step-by-Step Setup

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (copy the content below)
# Windows (PowerShell):
New-Item -Path .env -ItemType File
# Then add the following content:
```

Add this to `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/instagram_clone
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

```bash
# Start MongoDB (if not already running)
# Windows: Make sure MongoDB service is running
# Mac/Linux: mongod

# Start the backend server
npm run dev
```

Backend should now be running on `http://localhost:5000`

### 2. Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env.local file
# Windows (PowerShell):
New-Item -Path .env.local -ItemType File
# Then add the following content:
```

Add this to `frontend/.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

```bash
# Start the frontend development server
npm run dev
```

Frontend should now be running on `http://localhost:3000`

### 3. Using the Application

1. Open your browser and go to `http://localhost:3000`
2. Click "Sign up" to create a new account
3. After signing up, you'll be redirected to the home feed
4. Create posts, follow other users, like and comment on posts!

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is installed and running
- Check if the MongoDB service is running (Windows: Services, Mac/Linux: `sudo systemctl status mongod`)
- Verify the connection string in `.env` matches your MongoDB setup

### Port Already in Use
- Backend: Change `PORT` in `backend/.env`
- Frontend: Next.js will automatically use the next available port, or you can specify: `npm run dev -- -p 3001`

### CORS Errors
- Make sure the backend is running before starting the frontend
- Verify `NEXT_PUBLIC_API_URL` in `frontend/.env.local` matches your backend URL

### Module Not Found Errors
- Run `npm install` again in the respective directory
- Delete `node_modules` and `package-lock.json`, then run `npm install`

## Testing the API

You can test the backend API using tools like Postman or curl:

```bash
# Signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

Use the returned token in subsequent requests:
```bash
# Get feed (replace YOUR_TOKEN with the actual token)
curl -X GET http://localhost:5000/api/feed \
  -H "Authorization: Bearer YOUR_TOKEN"
```

