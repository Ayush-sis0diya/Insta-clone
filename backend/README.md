# Instagram Clone Backend

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/instagram_clone
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

3. Make sure MongoDB is running on your system

4. Start the server:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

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

## Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

