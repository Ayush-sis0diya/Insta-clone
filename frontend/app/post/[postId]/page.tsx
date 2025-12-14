'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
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

export default function PostDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const postId = params.postId as string;
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [commentLoading, setCommentLoading] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);

  useEffect(() => {
    if (user) {
      fetchPost();
    }
  }, [postId, user]);

  const fetchPost = async () => {
    try {
      const response = await api.get(`/posts/${postId}`);
      const postData = response.data;
      setPost(postData);
      setIsLiked(postData.likes.some((like: any) => like._id === user?.id));
      setLikesCount(postData.likes.length);
    } catch (error) {
      console.error('Error fetching post:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (!post) return;
    try {
      if (isLiked) {
        await api.post(`/posts/${postId}/unlike`);
        setLikesCount(likesCount - 1);
      } else {
        await api.post(`/posts/${postId}/like`);
        setLikesCount(likesCount + 1);
      }
      setIsLiked(!isLiked);
      fetchPost();
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !post) return;
    
    setCommentLoading(true);
    try {
      await api.post(`/posts/${postId}/comment`, { text: commentText });
      setCommentText('');
      fetchPost();
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to add comment');
    } finally {
      setCommentLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        Loading post...
      </div>
    );
  }

  if (!post) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        Post not found
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '40px', maxWidth: '800px' }}>
      <Link href="/" style={{ display: 'inline-block', marginBottom: '20px', color: '#0095f6' }}>
        ← Back to Feed
      </Link>

      <div className="card">
        <div className="card-header">
          <Link href={`/profile/${post.user._id}`} style={{ fontWeight: '600', color: '#262626' }}>
            {post.user.username}
          </Link>
        </div>

        <div>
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
          </div>

          <div style={{ marginBottom: '12px' }}>
            <strong>{likesCount}</strong> likes
          </div>

          <div style={{ marginBottom: '16px' }}>
            <strong>{post.user.username}</strong> {post.caption}
          </div>

          <div style={{ marginBottom: '16px' }}>
            <h3 style={{ marginBottom: '12px', fontSize: '16px', fontWeight: '600' }}>
              Comments ({post.comments.length})
            </h3>
            {post.comments.length === 0 ? (
              <div style={{ color: '#8e8e8e' }}>No comments yet</div>
            ) : (
              <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                {post.comments.map((comment) => (
                  <div key={comment._id} style={{ marginBottom: '12px' }}>
                    <Link
                      href={`/profile/${comment.user._id}`}
                      style={{ fontWeight: '600', color: '#262626', marginRight: '8px' }}
                    >
                      {comment.user.username}
                    </Link>
                    <span>{comment.text}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <form onSubmit={handleComment} style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Add a comment..."
              className="input"
              style={{ flex: 1 }}
            />
            <button
              type="submit"
              className="btn btn-primary"
              disabled={commentLoading || !commentText.trim()}
            >
              {commentLoading ? '...' : 'Post'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

