import { Link, useLoaderData } from "react-router";

const PostDetails = () => {
  const post = useLoaderData();
  const { title, body } = post;
  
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
      <Link to="/posts">Go to back</Link>
    </div>
  );
};

export default PostDetails;
