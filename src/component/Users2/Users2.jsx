import { use } from "react";

const Users2 = ({ userPromise }) => {
  const users = use(userPromise);

  return (
    <div>
      <h3>Users2 page</h3>
    </div>
  );
};

export default Users2;
