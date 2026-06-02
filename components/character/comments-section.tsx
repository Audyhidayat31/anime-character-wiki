'use client';

import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';

interface Comment {
  id: string;
  content: string;
  guestName: string;
  guestEmail: string;
  likes: number;
  createdAt: string;
}

interface CommentsSectionProps {
  characterId: string;
}

export default function CommentsSection({ characterId }: CommentsSectionProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', content: '' });

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await fetch(`/api/comments?characterId=${characterId}&limit=20`);
        if (res.ok) {
          const data = await res.json();
          setComments(data);
        }
      } catch (error) {
        console.error('Error fetching comments:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchComments();
  }, [characterId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.content) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          characterId,
          guestName: formData.name,
          guestEmail: formData.email,
          content: formData.content,
        }),
      });

      if (res.ok) {
        const newComment = await res.json();
        setComments([newComment[0], ...comments]);
        setFormData({ name: '', email: '', content: '' });
      }
    } catch (error) {
      console.error('Error submitting comment:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-12 md:py-16 border-t border-border">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">Comments</h2>

        {/* Comment Form */}
        <div className="max-w-2xl mb-12 p-6 bg-muted/50 rounded-lg border border-border">
          <h3 className="font-semibold mb-4">Leave a Comment</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="px-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="px-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <textarea
              placeholder="Share your thoughts about this character..."
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              rows={4}
              maxLength={1000}
              required
            />
            <div className="flex justify-between items-center">
              <p className="text-sm text-muted-foreground">
                {formData.content.length}/1000 characters
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 transition font-medium"
              >
                {isSubmitting ? 'Posting...' : 'Post Comment'}
              </button>
            </div>
          </form>
        </div>

        {/* Comments List */}
        {isLoading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-32 bg-muted rounded-lg animate-pulse" />
            ))}
          </div>
        ) : comments.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No comments yet. Be the first to share your thoughts!
            </p>
          </div>
        ) : (
          <div className="space-y-4 max-w-2xl">
            {comments.map((comment) => (
              <div
                key={comment.id}
                className="p-4 rounded-lg border border-border bg-muted/30"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-semibold">{comment.guestName}</p>
                    <p className="text-xs text-muted-foreground">{comment.guestEmail}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                  </p>
                </div>
                <p className="text-sm text-foreground">{comment.content}</p>
                <div className="mt-3 flex gap-4">
                  <button className="text-xs text-muted-foreground hover:text-primary transition">
                    👍 {comment.likes}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
