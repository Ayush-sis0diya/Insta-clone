# Instagram Clone - Full Stack Application

A mini Instagram clone built with Node.js/Express backend and Next.js frontend.

## Features

### Backend
- ✅ User Authentication (Signup, Login, JWT tokens)
- ✅ Follow/Unfollow System
- ✅ Post Creation (Image URL + Caption)
- ✅ Like/Unlike Posts
- ✅ Comments on Posts
- ✅ Feed (Posts from followed users)

### Frontend
- ✅ Login & Signup Screens
- ✅ Home Feed
- ✅ Create Post Screen
- ✅ Profile Page with Follow/Unfollow
- ✅ Post Detail with Like/Comment UI
- ✅ Responsive Design
- ✅ State Management with Context API
- ✅ API Integration with Axios

## Project Structure

```
INSTAGRAM/
├── backend/
│   ├── models/          # MongoDB models (User, Post)
│   ├── routes/          # API routes (auth, users, posts, feed)
│   ├── middleware/      # Authentication middleware
│   └── server.js        # Express server
├── frontend/
│   ├── app/             # Next.js app directory
│   ├── components/      # React components
│   ├── context/         # Auth context
│   └── lib/             # API utilities
└── README.md
```

## Setup Instructions

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/instagram_clone
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

4. Make sure MongoDB is running on your system

5. Start the server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User signup
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user (requires auth)

### Users
- `GET /api/users/:userId` - Get user profile
- `POST /api/users/:userId/follow` - Follow a user
- `POST /api/users/:userId/unfollow` - Unfollow a user

### Posts
- `POST /api/posts` - Create a post (requires auth)
- `GET /api/posts` - Get all posts (requires auth)
- `GET /api/posts/:postId` - Get single post (requires auth)
- `POST /api/posts/:postId/like` - Like a post (requires auth)
- `POST /api/posts/:postId/unlike` - Unlike a post (requires auth)
- `POST /api/posts/:postId/comment` - Add comment to post (requires auth)

### Feed
- `GET /api/feed` - Get feed (posts from followed users) (requires auth)

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- Next.js 14
- React 18
- TypeScript
- Axios for API calls
- Context API for state management

## Usage

1. Start MongoDB on your system
2. Start the backend server
3. Start the frontend development server
4. Open `http://localhost:3000` in your browser
5. Sign up for a new account or login
6. Create posts, follow users, like and comment on posts!

## Notes

- Make sure MongoDB is installed and running before starting the backend
- The JWT_SECRET in `.env` should be changed to a secure random string in production
- Image URLs in posts should be valid image URLs (you can use services like imgur, cloudinary, etc.)

