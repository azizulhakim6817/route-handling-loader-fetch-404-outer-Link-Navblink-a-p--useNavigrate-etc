import { useLoaderData } from "react-router";
import Post from "./Post";

const Posts = () => {
  const posts = useLoaderData();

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
      {posts.map((post, i) => (
        <Post key={i} post={post}></Post>
      ))}
    </div>
  );
};

export default Posts;
