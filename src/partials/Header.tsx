import "./Header.css";
import { NavLink, Link } from "react-router";

export default function Header() {

  return (
    <div className="hero">
      <Link to="/">
        <h1 className="text-white">Agroheritour4All</h1>
      </Link>
      {/* <img src={logo} /> */}
    </div>
  )

}