import { Link, useNavigate } from "react-router";

const Post = ({ post }) => {
  const navigrate = useNavigate();

  const { id, title, body } = post;
  const handleClick = () => {
    navigrate(`/posts/${id}`);
    //navigrate("/users");
  };

  const userStyle = {
    border: "2px solid gray",
    borderRadius: "8px",
    padding: "10px",
    margin: "10px",
    textAlign: "center",
    width: "60%",
  };

  return (
    <div style={userStyle}>
      <h3>Title: {title}</h3>
      <p>Description: {body}</p>
      {/* <Link to={`/posts/${id}`}>Post Details</Link> */}
      <button onClick={handleClick}>Post Details</button>
    </div>
  );
};

export default Post;
