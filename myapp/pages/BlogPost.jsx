import { useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
function BlogPost() {
  const { id } = useParams();
  

   // Destructuring the returned object
   const { data: post, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`
  );
  if(loading){

        return <div className="loading-message">Loading post...</div>;
  }
  if(error){
     return <div className="error-message">Error: {error}</div>;
  }
    if (!post) {
    return <div>Post not found.</div>;}
      return (
    <div className="blog-post-page">
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </div>
  );
}
export default BlogPost;