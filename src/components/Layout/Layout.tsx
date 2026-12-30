import { useContext } from "react";
import { Outlet } from "react-router-dom";
import { UserContext } from "../../Context/UserContext";
import Navbar from "../Navbar/Navbar";

export default function Layout() {
  const { userToken } = useContext(UserContext);

  return (
    <>
      <Navbar />

      <main
        className={`app-main min-h-screen pt-16 ${userToken ? "has-mobile-nav" : ""}`}
      >
        <Outlet />
      </main>
    </>
  );
}
