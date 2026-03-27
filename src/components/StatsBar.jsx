import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const StatsBar = () => {
    return (
        <section className="stats-bar pt-0 pb-4" style={{ backgroundColor: '#6200ee' }}>
            <Container fluid="xl">
                <Row className="text-center py-3 bg-white rounded-4 text-dark align-items-center mx-auto" style={{ maxWidth: '1100px' }}>
                    <Col md={3} className="border-end">
                        <h6 className="mb-0 fw-bold">4.6 ⭐⭐⭐⭐⭐</h6>
                        <small className="text-muted">1.08 million reviews</small>
                    </Col>
                    <Col md={3} className="border-end">
                        <h6 className="mb-0 fw-bold">Trusted by over</h6>
                        <small className="text-muted">40 million users</small>
                    </Col>
                    <Col md={3} className="border-end">
                        <h6 className="mb-0 fw-bold">15 million</h6>
                        <small className="text-muted">transactions per day</small>
                    </Col>
                    <Col md={3}>
                        <h6 className="mb-0 fw-bold">99.95% success</h6>
                        <small className="text-muted">rate within 10 seconds</small>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default StatsBar;