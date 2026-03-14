import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    // We wrap the whole card in a Link, but use CSS to keep it looking like a Card
    <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <Card style={{ width: "18rem", height: "100%" }} className="shadow-sm product-card-hover">
        <Card.Img 
          variant="top" 
          src={product.thumbnail} 
          style={{ height: "200px", objectFit: "cover" }} 
          alt={product.title}
        />
        <Card.Body className="d-flex flex-column">
          <Card.Title className="text-truncate">{product.title}</Card.Title>
          <Card.Subtitle className="mb-2 text-muted small">ID: {product.id}</Card.Subtitle>
          <Card.Text className="mt-auto">
            <h5 className="text-dark fw-bold">${product.price}</h5>
          </Card.Text>
          <Button variant="primary" className="w-100 mt-2">View Details</Button>
        </Card.Body>
      </Card>
    </Link>
  );
}

export default ProductCard;