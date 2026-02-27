import { Outlet } from "react-router-dom";

export default function ProductsLayout() {
  return (
    <div>
      <h1 className="text">Products</h1>
      <p className="text">Choose your favorite products 👇</p>
      <Outlet />
    </div>
  );
}