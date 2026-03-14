import "./Home.css";
import React from "react";
import Carousel from "../../Components/Carousel/Carousel";
import CategoryCard from "../../Components/CategoryCard";
import axios from "axios";
import { useEffect, useState } from "react";
import ProductCard from "../../Components/ProductCard";

function Home() {
  const [storeProducts, setStoreProducts] = useState([]);

  useEffect(() => {
    async function getProducts() {
      try {
        // limit=1000 is fine, but dummyjson only has about 194 products
        const response = await axios.get('https://dummyjson.com/products?limit=10000');
        console.log(response.data.products);
        setStoreProducts(response.data.products);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    }
    getProducts();
  }, []);

  return (
    <>
      <Carousel />
      <div className="container mt-4">
        <h1>Categories</h1>
        {/* Fixed typo: justfy -> justify */}
        <div className="d-flex justify-content-start gap-5 p-3 flex-wrap">
          <CategoryCard fileName={'Screenshot 2026-03-14 131316.png'} categoryName={'groceries'}/>
          <CategoryCard fileName={'Screenshot 2026-03-14 131406.png'} categoryName={'smartphones'}/>
          <CategoryCard fileName={'Screenshot 2026-03-14 131444.png'} categoryName={'beauty'}/>
          <CategoryCard fileName={'Screenshot 2026-03-14 131533.png'} categoryName={'fragrances'}/>
          <CategoryCard fileName={'Screenshot 2026-03-14 131607.png'} categoryName={'home-decoration'}/>
          <CategoryCard fileName={'Screenshot 2026-03-14 131636.png'} categoryName={'kitchen-accessories'}/>
          <CategoryCard fileName={'Screenshot 2026-03-14 131657.png'} categoryName={'laptops'}/>
          <CategoryCard fileName={'Screenshot 2026-03-14 131718.png'} categoryName={'mens-shirts'}/>
          <CategoryCard fileName={'Screenshot 2026-03-14 131757.png'} categoryName={'mens-watches'}/>
          <CategoryCard fileName={'Screenshot 2026-03-14 131839.png'} categoryName={'mobile-accessories'}/>
        </div>
      </div>

      <div className="container mt-4">
        <h1>Products</h1>
        <div className="d-flex justify-content-start column-gap-3 row-gap-3 flex-wrap">
          {/* FIX: Changed length > 1 to length > 0 
              FIX: Added a unique 'key' to the map function 
          */}
          {storeProducts && storeProducts.length > 0 ? (
            storeProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p>Loading products...</p>
          )}
        </div>
      </div>
    </>
  );
}

export default Home;