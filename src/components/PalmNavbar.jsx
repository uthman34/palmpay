import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import NavDropdown from 'react-bootstrap/NavDropdown';

const PalmNavbar = () => {
    return (
        <Navbar bg="white" expand="lg" sticky="top" className="shadow-sm py-3">
            <Container>
                <Navbar.Brand href="#" className="fw-bold" style={{ color: '#6200ee', fontSize: '1.5rem' }}>
                    PalmPay
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto align-items-center">
                        <Nav.Link href="#" className="mx-2 text-dark">Personal</Nav.Link>
                        <Nav.Link href="#" className="mx-2 text-dark">Business</Nav.Link>
                        <Nav.Link href="#" className="mx-2 text-dark">Company</Nav.Link>
                        <Nav.Link href="#" className="mx-2 text-dark">Impact</Nav.Link>
                        <Nav.Link href="#" className="mx-2 text-dark">Newsroom</Nav.Link>
                        <Button
                            className="ms-lg-4 px-4 fw-bold btn-sm rounded-pill"
                            style={{ backgroundColor: '#6200ee', border: 'none', borderRadius: '8px' }}
                        >
                            Login
                        </Button>


                        <NavDropdown
                            title={
                                <span className="d-inline-flex align-items-center">
                                    <span className="me-2">🇳🇬</span> Nigeria
                                </span>
                            }
                            id="region-dropdown"
                            className="ms-2 border rounded-pill px-2 bg-light"
                        >
                            <NavDropdown.Item href="#global">🌎 Global</NavDropdown.Item>
                            <NavDropdown.Item href="#ghana">🇬🇭 Ghana</NavDropdown.Item>
                            <NavDropdown.Item href="#tanzania">🇹🇿 Tanzania</NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default PalmNavbar;