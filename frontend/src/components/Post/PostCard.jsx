import { Link } from 'react-router-dom';
import Card from '../shared/Card';
import Button from '../shared/Button';

export default function PostCard({ post, liked, onLike, onDelete }) {
  return (
    <Card>
      <h3>{post.title}</h3>
      <p style={{ color: '#555', fontSize: '14px' }}>By {post.author || 'Claire'} • {post.date || 'Dec 2026'}</p>
      <p>{post.body.slice(0, 120)}...</p>
      <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
        <Link to={`/posts/${post.id}`}><Button>View</Button></Link>
        <button onClick={() => onLike(post.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px' }}>
          {liked ? '❤️' : '🤍'} {liked ? 'Liked' : 'Like'}
        </button>
        <button onClick={() => onDelete(post.id)} style={{ background: '#ff4444', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '5px', cursor: 'pointer' }}>
          Delete
        </button>
      </div>
    </Card>
  );
}
