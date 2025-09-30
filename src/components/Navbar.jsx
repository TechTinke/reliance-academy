import { NavLink } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";

function Navigation() {
  return (
    <Navbar expand="md" variant="dark" className="py-0">
      <Container fluid>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="mx-auto">
            <Nav.Link as={NavLink} to="/" exact activeClassName="active">
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/about" activeClassName="active">
              About
            </Nav.Link>
            <Nav.Link
              as={NavLink}
              to="/clubs-activities"
              activeClassName="active"
            >
              Clubs & Activities
            </Nav.Link>
            <Nav.Link as={NavLink} to="/gallery" activeClassName="active">
              Gallery
            </Nav.Link>
            <Nav.Link as={NavLink} to="/contact" activeClassName="active">
              Contact
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navigation;
