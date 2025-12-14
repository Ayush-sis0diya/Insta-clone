'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import PostCard from './PostCard';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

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

export default function Feed() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, logout } = useAuth();

  useEffect(() => {
    fetchFeed();
  }, []);

  const fetchFeed = async () => {
    try {
      const response = await api.get('/feed');
      setPosts(response.data);
    } catch (error) {
      console.error('Error fetching feed:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '40px' }}>Loading feed...</div>;
  }

  return (
    <div>
      <nav style={{
        background: 'white',
        borderBottom: '1px solid #dbdbdb',
        padding: '12px 0',
        marginBottom: '20px',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Instagram</h2>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <Link href="/create-post" style={{ color: '#262626', fontSize: '14px' }}>
              Create Post
            </Link>
            <Link href={`/profile/${user?.id}`} style={{ color: '#262626', fontSize: '14px' }}>
              Profile
            </Link>
            <button onClick={logout} className="btn btn-secondary" style={{ fontSize: '12px', padding: '6px 12px' }}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      {posts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p style={{ marginBottom: '20px', color: '#8e8e8e' }}>
            Your feed is empty. Follow some users to see their posts!
          </p>
          <Link href="/create-post" className="btn btn-primary">
            Create Your First Post
          </Link>
        </div>
      ) : (
        <div>
          {posts.map((post) => (
            <PostCard key={post._id} post={post} onUpdate={fetchFeed} />
          ))}
        </div>
      )}
    </div>
  );
}

