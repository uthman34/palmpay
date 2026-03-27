import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import heroImage from '../assets/hero.png';

const Hero = () => {
    return (
        <section className="bg-purple-wrapper" style={{ backgroundColor: '#6200ee', width: '100%' }}>
            <Container fluid="xxl" style={{ color: 'white', padding: '80px 0 48px 0' }}>
                <Row className="align-items-center">
                    <Col lg={6} md={12} className="text-start">
                        <h2 className="display-3 fw-bold mb-4 ms-2" style={{ lineHeight: '1.1' }}>
                            The Smarter Way <br /> to Bank is Here
                        </h2>
                        <p className="lead mb-5 ms-2" style={{ opacity: '0.9', fontSize: '1.25rem' }}>
                            Tools to help you pay, earn, save and <br /> grow - all in one app
                        </p>

                        <div className="d-flex gap-3 mb-4">
                            <Button variant="light" className="px-4 py-2 d-flex align-items-center rounded-3">
                                <span className="me-2">Google Play</span>
                            </Button>
                            <Button variant="dark" className="px-4 py-2 d-flex align-items-center rounded-3">
                                <span className="me-2">App Store</span>
                            </Button>
                        </div>

                        <div className="d-flex align-items-center gap-3 mt-4" style={{ fontSize: '0.8rem', opacity: '0.8' }}>
                            <span>Licensed by the CBN</span>
                            <span>|</span>
                            <span>Deposits insured by NDIC</span>
                        </div>
                    </Col>

                    <Col lg={6} md={12} className="text-center position-relative">
                        <img
                            src={heroImage}
                            alt="PalmPay App Mockup"
                            className="img-fluid"
                            style={{ maxHeight: '550px' }}
                        />
                    </Col>
                </Row>
            </Container>


        </section>
    );
};

export default Hero;
