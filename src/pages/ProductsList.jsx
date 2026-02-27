import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function ProductsList() {
  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}