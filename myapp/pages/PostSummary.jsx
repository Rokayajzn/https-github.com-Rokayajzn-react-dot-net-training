// src/components/PostSummary.jsx
import { Link } from "react-router-dom";

export default function PostSummary(props) {
    const { id, title } = props.content;
    return (
        <div className="post-summary">
            <h3>{title}</h3>
            <Link to={`/blog/${id}`}>Read more</Link>
           
        </div>
    );
}
