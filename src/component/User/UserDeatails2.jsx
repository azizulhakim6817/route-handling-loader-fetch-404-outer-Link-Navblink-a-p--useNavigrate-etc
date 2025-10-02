import { use } from "react";

const UserDeatails2 = ({ userPromise }) => {
  const user = use(userPromise);
  console.log(user);

  const { name, email, phone, website, username } = user;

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

export default UserDeatails2;
