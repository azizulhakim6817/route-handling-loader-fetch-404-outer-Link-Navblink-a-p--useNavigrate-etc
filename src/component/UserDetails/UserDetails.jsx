import { useLoaderData } from "react-router";

const UserDetails = () => {
  const users = useLoaderData();

  const { id, name, email, phone, website, username } = users;

  const userStyle = {
    border: "2px solid gray",
    borderRadius: "8px",
    padding: "10px",
    margin: "10px",
    textAlign: "center",
  };
  return (
    <div style={userStyle}>
      <h1>{name}</h1>
      <p>{username}</p>
      <p>{email}</p>
      <p>{phone}</p>
      <p>Website : {website}</p>
    </div>
  );
};

export default UserDetails;
