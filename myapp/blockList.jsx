import useFetch from "./routersandhookex";
import { Link } from 'react-router-dom';
const url='https://jsonplaceholder.typicode.com/posts';

function BlogList() {
  const { data: posts, loading, error } = useFetch(url);
    if (loading) {
    return <div className="loading-message">Loading blog posts...</div>;
  }

  if (error) {
    return <div className="error-message">Error: {error}</div>;
  }

  return (
    <div className="blog-list-page">
      <h1>All Blog Posts</h1>
      <div className="posts-container">
        {posts && posts.map(post => (
          <div key={post.id} className="post-item">
            <h2>{post.title}</h2>
            <p>{post.body.substring(0, 100)}...</p>
            <Link to={`/posts/${post.id}`}>Read more</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BlogList;
    
