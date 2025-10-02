import { Link } from "react-router";

const Footer = () => {
  return (
    <div>
      <h3>
        Footer sections 2020 <Link to="/">Home</Link>{" "}
        <Link to="/mobiles">Mobiles</Link>
      </h3>
    </div>
  );
};

export default Footer;
