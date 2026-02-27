import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="nav ">
      <h2>🛒 MyShop</h2>

      <div>
        <NavLink to="/" className="link">Home</NavLink>
        <NavLink to="/products" className="link">Products</NavLink>
      </div>
    </nav>
  );
}