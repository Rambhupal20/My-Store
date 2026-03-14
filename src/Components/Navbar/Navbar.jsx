import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom"; // Recommended for the Brand link

function StoreNavbar() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary shadow-sm">
      <Container fluid>
        {/* Use as={Link} so clicking the logo doesn't refresh the whole page */}
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <img
            src="/Screenshot 2026-03-14 134716.png" // FIX: Removed 'public'
            alt="Logo"
            height="40" // FIX: Added height
            className="d-inline-block align-top me-2" // Added margin-end (me-2) for spacing
          />
          My Store
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: "100px" }}
            navbarScroll
          >
            {/* You can add Nav.Link items here later */}
          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default StoreNavbar;