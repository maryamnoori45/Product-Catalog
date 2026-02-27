import { useParams, useNavigate } from "react-router-dom";
import { products } from "../data/products";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === id);

  if (!product)
    return (
      <div>
        <h2>Product not found 😢</h2>
        <button className="btn" onClick={() => navigate("/products")}>
          Back
        </button>
      </div>
    );

  return (
    <div className="details">
      <img src={product.image} />

      <div>
        <h2>{product.name}</h2>
        <p>Price: ${product.price}</p>
        <p>Category: {product.category}</p>
        <p>{product.description}</p>

        <button className="btn" onClick={() => navigate(-1)}>Back</button>
      </div>
    </div>
  );
}