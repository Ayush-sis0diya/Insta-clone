'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import PostCard from '@/components/PostCard';
import Link from 'next/link';

interface User {
  id: string;
  username: string;
  email: string;
  followers: number;
  following: number;
  isFollowing: boolean;
}

interface Post {
  _id: string;
  user: {
    _id: string;
    username: string;
  };
  imageUrl: string;
  caption: string;
  likes: Array<{ _id: string; username: string }>;
  comments: Array<{
    _id: string;
    user: { _id: string; username: string };
    text: string;
    createdAt: string;
  }>;
  createdAt: string;
}

export default function ProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { user: currentUser } = useAuth();
  const userId = params.userId as string;
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [following, setFollowing] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    if (currentUser) {
      fetchProfile();
    }
  }, [userId, currentUser]);

  const fetchProfile = async () => {
    try {
      const response = await api.get(`/users/${userId}`);
      setUser(response.data.user);
      setPosts(response.data.posts);
      setFollowing(response.data.user.isFollowing);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    if (!user) return;
    setActionLoading(true);
    try {
      if (following) {
        await api.post(`/users/${userId}/unfollow`);
        setFollowing(false);
        setUser({ ...user, followers: user.followers - 1 });
      } else {
        await api.post(`/users/${userId}/follow`);
        setFollowing(true);
        setUser({ ...user, followers: user.followers + 1 });
      }
    } catch (error: any) {
      alert(error.response?.data?.message || 'Action failed');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        Loading profile...
      </div>
    );
  }

  if (!user) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        User not found
      </div>
    );
  }

  const isOwnProfile = currentUser?.id === userId;

  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      <div className="card" style={{ marginBottom: '40px' }}>
        <div className="card-body" style={{ padding: '30px' }}>
          <div style={{ display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div>
              <div style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                background: '#dbdbdb',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '40px'
              }}>
                {user.username[0].toUpperCase()}
              </div>
            </div>
            
            <div style={{ flex: 1, minWidth: '200px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px', flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '28px', fontWeight: '300' }}>{user.username}</h1>
                {!isOwnProfile && (
                  <button
                    onClick={handleFollow}
                    className={following ? 'btn btn-secondary' : 'btn btn-primary'}
                    disabled={actionLoading}
                  >
                    {actionLoading ? '...' : following ? 'Unfollow' : 'Follow'}
                  </button>
                )}
                {isOwnProfile && (
                  <Link href="/create-post" className="btn btn-secondary">
                    Create Post
                  </Link>
                )}
              </div>
              
              <div style={{ display: 'flex', gap: '40px', marginBottom: '20px' }}>
                <div>
                  <strong>{posts.length}</strong> posts
                </div>
                <div>
                  <strong>{user.followers}</strong> followers
                </div>
                <div>
                  <strong>{user.following}</strong> following
                </div>
              </div>
              
              <div>
                <strong>{user.email}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {posts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#8e8e8e' }}>
          No posts yet
        </div>
      ) : (
        <div>
          <h2 style={{ marginBottom: '20px', fontSize: '18px', fontWeight: '600' }}>Posts</h2>
          {posts.map((post) => (
            <PostCard key={post._id} post={post} onUpdate={fetchProfile} />
          ))}
        </div>
      )}
    </div>
  );
}

