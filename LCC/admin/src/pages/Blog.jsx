import { useState, useEffect } from 'react';
import { getBlogPosts, deleteBlogPost } from '../utils/api';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const data = await getBlogPosts();
      setPosts(data.data || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this post?')) {
      try {
        await deleteBlogPost(id);
        fetchPosts();
      } catch (error) {
        alert('Failed to delete');
      }
    }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Blog Posts</h1>
        <button className="btn-primary">Add New Post</button>
      </div>

      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post._id} className="card flex gap-6">
            <img src={post.image} alt={post.title} className="w-48 h-32 object-cover rounded-lg" />
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2">{post.title}</h3>
              <p className="text-gray-600 mb-4">{post.excerpt}</p>
              <div className="flex gap-4 items-center">
                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">{post.category}</span>
                <span className="text-gray-500 text-sm">{new Date(post.publishedAt).toLocaleDateString()}</span>
                <button className="btn-secondary ml-auto">Edit</button>
                <button onClick={() => handleDelete(post._id)} className="btn-danger">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
