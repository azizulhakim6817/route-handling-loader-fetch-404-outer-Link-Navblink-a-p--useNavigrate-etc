import { Suspense, useState } from "react";
import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
  useParams,
} from "react-router";
import UserDeatails2 from "./userDeatails2";

const User = (user) => {
  const navigrate = useNavigate();
  const location = useLocation();
  const params = useParams();
  // console.log("lksakj", params);
  const { id, name, username, email, phone, website } = user.user;
  //const navigate = useNavigate();
  const [showInfo, setShowInfo] = useState(false);

  const [visitHome, setVisitHome] = useState(false);
  if (visitHome) {
    return <Navigate to="/"></Navigate>;
  }

  const userPromise = fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  ).then((res) => res.json());

  const userStyle = {
    border: "2px solid gray",
    borderRadius: "8px",
    padding: "10px",
    margin: "10px",
    textAlign: "center",
  };

  return (
    <div style={userStyle}>
      <h3>Current Path: {location.pathname}</h3>
      <p>Search Query: {location.search}</p>
      <p>Hash: {location.hash}</p>
      <br />
      <h3 style={{ font: "bold", color: "blue", fontSize: "20px" }}>
        Name: {name}
      </h3>
      <p>Email: {email}</p>
      <p>UserName: {username}</p>
      <p>Phone: {phone}</p>
      <p>Website: {website}</p>
      <p>Address: {user.user.address.city}</p>
      <p>Geo :-Lng : {user.user.address.geo.lng}</p>
      <Link to={`/users/${id}`}>User Details</Link>
      <button
        onClick={() => {
          navigrate(-1);
        }}
      >
        Go Back
      </button>
      {/*    <button
        onClick={() => {
          navigate(`/users/${params.id}`);
        }}
      >
        Users
      </button> */}
      <button onClick={() => setShowInfo(!showInfo)}>
        {showInfo ? "Hide" : "Show"} info
      </button>
      {showInfo && (
        <Suspense fallback={<h2>Loading...</h2>}>
          <UserDeatails2 userPromise={userPromise}></UserDeatails2>
        </Suspense>
      )}
      <button onClick={() => setVisitHome(true)}>Visit Home</button>
    </div>
  );
};

export default User;
