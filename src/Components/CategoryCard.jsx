import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom"; 

function CategoryCard({ fileName, categoryName }) {
  return (
    /* Link to the specific category route */
    <Link to={`/category/${categoryName}`} style={{ textDecoration: 'none' }}>
      <Card
        className="bg-dark text-white border-0 shadow"
        style={{ width: "250px", height: "200px", overflow: "hidden", cursor: "pointer" }}
      >
        <Card.Img
          src={`/${fileName}`} 
          style={{ width: "100%", height: "200px", objectFit: "cover" }}
          alt={categoryName}
        />
        
        <Card.ImgOverlay 
          style={{ 
            background: 'rgba(0, 0, 0, 0.4)', 
            display: "flex", 
            justifyContent: "center", 
            alignItems: "center"
          }}
        >
          <Card.Title 
            style={{ 
              fontSize: "28px", 
              fontWeight: "bold", 
              textTransform: "capitalize" 
            }}
          >
            {categoryName}
          </Card.Title>
        </Card.ImgOverlay>
      </Card>
    </Link>
  );
}

export default CategoryCard;