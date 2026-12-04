import PostCard from './PostCard';

export default function PostList({ posts, likedPosts, onLike, onDelete }) {
  if (!posts.length) return <p>No posts found. Create your first post!</p>;
  return (
    <div>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} liked={likedPosts.includes(post.id)} onLike={onLike} onDelete={onDelete} />
      ))}
    </div>
  );
}
