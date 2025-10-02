import { useLoaderData } from "react-router";
import User from "../User/User";

const Users = () => {
  const users = useLoaderData();

  //console.log(users);
  return (
    <div>
      {users.map((user, i) => (
        <User key={i} user={user}></User>
      ))}
    </div>
  );
};

export default Users;
