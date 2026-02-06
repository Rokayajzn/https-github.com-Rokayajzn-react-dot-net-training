import useFetch from '../hooks/useFetch';
import PostSummary from './PostSummary';
import { Link } from 'react-router-dom';
const url = 'https://jsonplaceholder.typicode.com/posts';

function BlogList() {
  const { data: posts, loading, error } = useFetch(url);
  if (loading) {
    return <div className="loading-message">Loading blog posts...</div>;
  }

  if (error) {
    return <div className="error-message">Error: {error}</div>;
  }

  return (
    <div>
      <h2>Blog List</h2>
      {posts.map((post) => (
        <PostSummary key={post.id} content={post} color='red' />
      ))}
    </div>
  );
}


export default BlogList;

