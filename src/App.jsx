import Home from "./Pages/Home/Home";
import StoreNavbar from "./Components/Navbar/Navbar";
import Product from "./Pages/Product/Product";
import CategoryProducts from "./Pages/CategoryProducts/CategoryProducts"; // New Page
import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <div style={{ overflow: "hidden" }}>
      {/* Navbar stays at the top of every page */}
      <StoreNavbar />

      <Routes>
        {/* 1. Main Home Page */}
        <Route path='/' element={<Home />} />
        
        {/* 2. Individual Product Detail Page */}
        <Route path='/product/:id' element={<Product />} />

        {/* 3. Category Filter Page (New Fix) */}
        <Route path='/category/:categoryName' element={<CategoryProducts />} />
        
        {/* Optional: Add a 404 Not Found route */}
        <Route path="*" element={<div className="text-center mt-5"><h1>404 - Page Not Found</h1></div>} />
      </Routes>
    </div>
  );
}

export default App;