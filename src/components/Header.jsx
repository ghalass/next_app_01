"use client";

import {
  Badge,
  Container,
  Nav,
  Navbar,
  NavDropdown,
  Offcanvas,
} from "react-bootstrap";
import Link from "next/link";

const Header = () => {
  return (
    <div>
      <Navbar key="sm" expand="sm" className="bg-body-tertiary mb-3 shadow-sm">
        <Container fluid>
          <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-sm`} />
          <Navbar.Brand href="/" as={Link}>
            LOGO
          </Navbar.Brand>
          <Navbar.Offcanvas
            id={`offcanvasNavbar-expand-sm`}
            aria-labelledby={`offcanvasNavbarLabel-expand-sm`}
            placement="start"
          >
            <Offcanvas.Header closeButton>
              <Offcanvas.Title id={`offcanvasNavbarLabel-expand-sm`}>
                TITRE
              </Offcanvas.Title>
            </Offcanvas.Header>

            <Offcanvas.Body>
              <Nav className="justify-content-start flex-grow-1">
                <Nav.Link href="/" as={Link}>
                  Home
                </Nav.Link>
                <NavDropdown
                  title="Configs"
                  id={`offcanvasNavbarDropdown-expand-sm`}
                >
                  <NavDropdown.Item href="/">Action</NavDropdown.Item>
                  <NavDropdown.Item href="/">Another action</NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item href="/">
                    Something else here
                  </NavDropdown.Item>
                </NavDropdown>
                <Nav.Link href="/about" as={Link}>
                  About
                </Nav.Link>
              </Nav>

              <Nav className="justify-content-end align-items-center">
                <Badge pill bg="info">
                  Admin
                </Badge>
                <NavDropdown title="GHALASS" align={"end"}>
                  <NavDropdown.Item href="/">Profile</NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item href="/">Se déconnecté</NavDropdown.Item>
                </NavDropdown>
              </Nav>
            </Offcanvas.Body>
          </Navbar.Offcanvas>
        </Container>
      </Navbar>
    </div>
  );
};

export default Header;
