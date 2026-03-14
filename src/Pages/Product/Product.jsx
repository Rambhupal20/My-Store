import "./Product.css";
import { useEffect, useState } from "react";
import ProductCarousel from "../../Components/ProductCarousel/ProductCarousel";
import axios from 'axios';
import { useParams } from "react-router-dom";

function Product() {
  const [product, setProduct] = useState(null); 
  const { id } = useParams(); // This gets the ID from the URL

  useEffect(() => {
    // This function runs every time the 'id' changes
    async function productDetails() {
      try {
        // 1. Reset product to null so the user sees "Loading" instead of old data
        setProduct(null); 

        // 2. Fetch the new product using the ID from the URL
        const response = await axios.get(`https://dummyjson.com/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    }

    if (id) {
      productDetails();
    }

    // FIX: You MUST include [id] here. 
    // This tells React to re-run the code inside whenever the ID in the URL changes.
  }, [id]); 

  // 3. Prevent crashing: If product is null, show a loading message
  if (!product) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary"></div>
        <h3>Loading Product Details...</h3>
      </div>
    );
  }

  return (
    <div className="product-page d-flex">
      <div className="product-images-div halfdiv d-flex justify-content-center align-items-center">
        {/* FIX: key={id} forces the carousel to restart for the new product */}
        <ProductCarousel images={product.images} key={id} />
      </div>
      <div className="product-info-div halfdiv d-flex align-items-start">
        <div className="d-flex flex-column row-gap-3 p-4">
          <h1>{product.title}</h1>
          <h3 className="text-success">Price ${product.price}</h3>
          <h5 className="text-secondary text-capitalize">{product.category}</h5>
          <p>{product.description}</p>
          <button className="btn btn-primary btn-lg w-25">Add To Cart</button>
        </div>
      </div>
    </div>
  );
}

export default Product;