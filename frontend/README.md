# Instagram Clone Frontend

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

3. Make sure the backend server is running

4. Start the development server:
```bash
npm run dev
```

The app will run on `http://localhost:3000`

## Features

- **Login & Signup**: User authentication with JWT tokens
- **Home Feed**: Displays posts from users you follow
- **Create Post**: Form to add new posts with image URL and caption
- **Profile Page**: View user profile with posts, followers, following count, and follow/unfollow button
- **Post Detail**: Full view of a post with interactive like and comment UI

## Pages

- `/login` - Login page
- `/signup` - Signup page
- `/` - Home feed
- `/create-post` - Create new post
- `/profile/[userId]` - User profile page
- `/post/[postId]` - Post detail page

