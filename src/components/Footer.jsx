import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
    return (
        <footer className="text-white">
            {/* Upper Purple Banner */}
            <div style={{ backgroundColor: '#6200ee', padding: '40px 0' }}>
                <Container>
                    <Row className="align-items-center justify-content-between">
                        <Col lg={7} className="text-center text-lg-start mb-4 mb-lg-0">
                            <h2 className="fw-bold mb-0">Join 40 million users who love PalmPay</h2>
                        </Col>
                        <Col lg={5} className="d-flex justify-content-center justify-content-lg-end gap-3">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" height="45" style={{ cursor: 'pointer' }} />
                            <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" height="45" style={{ cursor: 'pointer' }} />
                        </Col>
                    </Row>
                </Container>
            </div>

        </footer>
    );
};

export default Footer;