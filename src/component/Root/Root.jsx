import { Outlet, useNavigation } from "react-router";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import "./Root.css";
import SideBar from "../SideBar/SideBar";

const Root = () => {
  const navigation = useNavigation();

  return (
    <div className="style">
      <Header></Header>
      <div className="flex">
        <aside>
          <SideBar></SideBar>
          {navigation.state === "loading" && <span>Loading...</span>}
        </aside>
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default Root;
