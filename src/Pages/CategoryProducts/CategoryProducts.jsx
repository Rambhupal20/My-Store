import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import ProductCard from "../../Components/ProductCard";

function CategoryProducts() {
  const [products, setProducts] = useState([]);
  const { categoryName } = useParams(); // Gets 'groceries', 'laptops', etc.

  useEffect(() => {
    async function fetchCategoryData() {
      try {
        const res = await axios.get(`https://dummyjson.com/products/category/${categoryName}`);
        setProducts(res.data.products);
      } catch (err) {
        console.error("Failed to fetch category products", err);
      }
    }
    fetchCategoryData();
  }, [categoryName]); // Re-run if user clicks a different category

  return (
    <div className="container mt-4">
      <h1 className="text-capitalize mb-4">Category: {categoryName}</h1>
      <div className="d-flex justify-content-start gap-3 flex-wrap">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default CategoryProducts;