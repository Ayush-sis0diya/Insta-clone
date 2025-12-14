'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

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

interface PostCardProps {
  post: Post;
  onUpdate: () => void;
}

export default function PostCard({ post, onUpdate }: PostCardProps) {
  const { user } = useAuth();
  const router = useRouter();
  const [isLiked, setIsLiked] = useState(
    post.likes.some(like => like._id === user?.id)
  );
  const [likesCount, setLikesCount] = useState(post.likes.length);
  const [showComments, setShowComments] = useState(false);

  const handleLike = async () => {
    try {
      if (isLiked) {
        await api.post(`/posts/${post._id}/unlike`);
        setLikesCount(likesCount - 1);
      } else {
        await api.post(`/posts/${post._id}/like`);
        setLikesCount(likesCount + 1);
      }
      setIsLiked(!isLiked);
      onUpdate();
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  const handlePostClick = () => {
    router.push(`/post/${post._id}`);
  };

  return (
    <div className="card">
      <div className="card-header">
        <Link href={`/profile/${post.user._id}`} style={{ fontWeight: '600', color: '#262626' }}>
          {post.user.username}
        </Link>
      </div>
      
      <div style={{ cursor: 'pointer' }} onClick={handlePostClick}>
        <img
          src={post.imageUrl}
          alt={post.caption}
          style={{
            width: '100%',
            height: 'auto',
            display: 'block'
          }}
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/500x500?text=Image+Not+Found';
          }}
        />
      </div>

      <div className="card-body">
        <div style={{ display: 'flex', gap: '16px', marginBottom: '12px' }}>
          <button
            onClick={handleLike}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '24px'
            }}
          >
            {isLiked ? '❤️' : '🤍'}
          </button>
          <button
            onClick={() => setShowComments(!showComments)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '24px'
            }}
          >
            💬
          </button>
        </div>

        <div style={{ marginBottom: '8px' }}>
          <strong>{likesCount}</strong> likes
        </div>

        <div style={{ marginBottom: '8px' }}>
          <strong>{post.user.username}</strong> {post.caption}
        </div>

        {post.comments.length > 0 && (
          <div style={{ marginBottom: '8px' }}>
            {showComments ? (
              <div>
                {post.comments.map((comment) => (
                  <div key={comment._id} style={{ marginBottom: '4px' }}>
                    <strong>{comment.user.username}</strong> {comment.text}
                  </div>
                ))}
              </div>
            ) : (
              <button
                onClick={() => setShowComments(true)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#8e8e8e',
                  cursor: 'pointer',
                  padding: 0
                }}
              >
                View all {post.comments.length} comments
              </button>
            )}
          </div>
        )}

        <button
          onClick={handlePostClick}
          style={{
            background: 'none',
            border: 'none',
            color: '#8e8e8e',
            cursor: 'pointer',
            padding: 0,
            fontSize: '14px'
          }}
        >
          View comments
        </button>
      </div>
    </div>
  );
}

