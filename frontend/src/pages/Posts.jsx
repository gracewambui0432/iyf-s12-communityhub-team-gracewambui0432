import { useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import PostList from '../components/Post/PostList';
import Input from '../components/shared/Input';

const defaultPosts = [
  { id: 1, title: 'Welcome to Community Hub!', body: 'Hello everyone! This is Claire. I am excited to share my ideas with you all. This community is a great place to learn, connect and grow together. Let us support each other and build something amazing!', author: 'Claire', date: 'Dec 2026' },
  { id: 2, title: 'My First Post - Grace', body: 'Hi everyone, I am Grace! I love coding and helping others. Today I learned how to build a React app with routing and local storage. I am so happy to be part of this team!', author: 'Grace', date: 'Dec 2026' },
  { id: 3, title: 'How to Stay Motivated', body: 'Staying motivated is hard but possible. Set small goals, celebrate small wins, and keep learning every day. Remember, every expert was once a beginner. Keep going!', author: 'Claire', date: 'Dec 2026' },
  { id: 4, title: 'Teamwork Makes the Dream Work', body: 'Working with Grace has been amazing. We help each other, share ideas and solve problems together. Teamwork is the key to success in any project!', author: 'Grace', date: 'Dec 2026' },
];

export default function Posts() {
  const [search, setSearch] = useState('');
  const [likedPosts, setLikedPosts] = useLocalStorage('likedPosts', []);
  const [posts, setPosts] = useLocalStorage('myPosts', defaultPosts);

  const filtered = posts.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()) || p.body.toLowerCase().includes(search.toLowerCase()));

  const toggleLike = (id) => {
    setLikedPosts(likedPosts.includes(id) ? likedPosts.filter((x) => x !== id) : [...likedPosts, id]);
  };

  const deletePost = (id) => {
    setPosts(posts.filter((p) => p.id !== id));
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h2>All Posts</h2>
      <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search posts..." />
      <div style={{ marginTop: '20px' }}>
        <PostList posts={filtered} likedPosts={likedPosts} onLike={toggleLike} onDelete={deletePost} />
      </div>
    </div>
  );
}
