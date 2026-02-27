import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <span>{product.category}</span>

      <Link to={`/products/${product.id}`} className="btn">
        View Details
      </Link>
    </div>
  );
}